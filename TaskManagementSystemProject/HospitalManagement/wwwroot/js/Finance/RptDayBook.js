
window.onload = function () {
    $(".DivGrid").hide();
    $(".dailyBreakup").hide();
};

$(document).on('click', '.SearchDetailedView', function () {
    $(".dailyBreakup").hide();
    $(".ledgerTransaction").show();
    if (document.getElementById('HFSearchResult').value === '1' && document.getElementById('HFVoucherDetailedView').value === "0") {
        document.getElementById('HFVoucherDetailedView').value = "1";

        $(".VoucherCondensedView").hide();
        $(".VoucherDetailedView").show();
     
    }

});
$(document).on('click', '.SearchCondensedView', function () {
    $(".dailyBreakup").hide();
    $(".ledgerTransaction").show();
    if (document.getElementById('HFSearchResult').value === '1' && document.getElementById('HFVoucherDetailedView').value === "1") {
        document.getElementById('HFVoucherDetailedView').value = "0";

        $(".VoucherDetailedView").hide();
        $(".VoucherCondensedView").show();

    }

});
$(document).on('click', '.btnSearch', function () {
    debugger;
    $(".dailyBreakup").hide();
    $(".ledgerTransaction").show();
   
    var FromDate = document.getElementById('FromDate').value;
    var ToDate = document.getElementById('ToDate').value;
    var msg = "";
   
    document.getElementById('spnDate').innerHTML = '';
    document.getElementById('spnOpeningBalD').innerHTML = '';
  

    $(".dailyBreakup").hide();
    $(".VoucherCondensedView").hide();

    if (FromDate === "") {
        msg = "Please select required fields";
    }
    else if (ToDate === "") {
        msg = "Please select required fields";
    }
    
    if (msg === "") {
       
        document.getElementById('spnDate').innerHTML = FromDate + ' To ' + ToDate;

        $.ajax({
            url: "/RptDetailedDayBook/GetDayBookDetails",
            type: "GET",
            data: { FromDate: FromDate, ToDate: ToDate },
            success: function (result) {
                var jsonData = JSON.parse(result);

                if (jsonData && jsonData.Table && jsonData.Table.length > 0) {

                    $(".DivGrid").show();
                    BindDayBookData(jsonData.Table, jsonData.Table1, jsonData.Table2, jsonData.Table3)
                    document.getElementById('HFSearchResult').value = "1";
                }
            },
            error: function (xhr, StatusCode, error) {

                Swal.fire("Warning", "Unable to fetching Ledger Details", "warning");
            }
        });
    }
    else
        Swal.fire("Warning", msg, "warning");

});
function BindDayBookData(jsonData, VoucherDetails, ItemDetails,BillByBillDetails) {

    var tbody = '';
    var tfoot = '';

    var chkDebitAmt = '0';
    var chkCreditAmt = '0';
   // var chkClosingBal = '0';
    $(".DebitAmt").show();
    $(".CreditAmt").show();
   // $(".ClosingBal").show();


    if (document.querySelector('.chkDebitAmt').checked) {
        chkDebitAmt = '1';
    }
    if (document.querySelector('.chkCreditAmt').checked) {
        chkCreditAmt = '1';
    }
   

    var itemFirstrow = jsonData[0];
    var Opening = 0.00;
    var totalCr = 0.00;
    var totalDr = 0.00;
    var VoucherTxId = '';
    var VoucherId = '';

   
    if (jsonData.length > 0) {
        debugger;
        for (var i = 0; i < jsonData.length; i++) {
            debugger;
            var item = jsonData[i];

            var RowCreateStatus = "0";

            var RowOpening = 0.00;
            var LedgerTxAmt = 0.00;
            LedgerTxAmt = parseFloat(item.LedgerTxAmt).toFixed(2)

            if (parseFloat(LedgerTxAmt).toFixed(2) < 0) {
                if (chkDebitAmt === '1') {
                    RowCreateStatus = "1";
                }
            }
            else {
                if (chkCreditAmt === '1') {
                    RowCreateStatus = "1";
                }
            }

            if (RowCreateStatus === '1') {
                VoucherTxId = item.VoucherTxId;
                VoucherId = item.VoucherId;
                tbody += '<tr>';
                tbody += '<td>' + item.VoucherTxDate + '</td>';

                tbody += '<td width="500px"><span class="VoucherCondensedView">' + item.LedgerName + '</span>'
                /*tbody += '<td>< span class="VoucherDetailedView><b>' + item.LedgerName + '</b></span>'*/
                tbody += '<div class="VoucherDetailedView">';
                tbody += '<span ><b>' + item.LedgerName + '</b></span>'
                tbody += '<table class="table table-hover table-bordered table-wrap">';
                
                //let PartyData = PartyLedger.filter(Voucher => Voucher.VoucherTxId == VoucherTxId);
                //for (var j = 0; j < PartyData.length; j++) {
                //        var Pitem = PartyData[j];

                //        tbody += '<tr>';
                //        tbody += '<td>' + Pitem.LedgerName + '</td>';
                //      /*  tbody += '<td class="RightAlign">' + Vitem.TxAmt + '  ' + Vitem.AmtType + '</td>';*/
                //        tbody += '</tr>';

                //    }
               
                if (document.querySelector('.chkOppositeLedger').checked) {
                    let VoucherData = VoucherDetails.filter(Voucher => Voucher.VoucherTxId == VoucherTxId);
                    for (var j = 0; j < VoucherData.length; j++) {
                        var Vitem = VoucherData[j];

                        tbody += '<tr>';
                        tbody += '<td>' + Vitem.LedgerName + '</td>';
                        tbody += '<td class="RightAlign">' + Vitem.TxAmt + '  ' + Vitem.AmtType + '</td>';
                        tbody += '</tr>';

                    }
                }



                if (document.querySelector('.chkNarration').checked) {

                    tbody += '<tr class="Narration">';
                    tbody += '<td colspan="2">Narration : ' + item.Narration + '</td>';
                    tbody += '</tr>';
                }

                tbody += ' </table>';

                if (document.querySelector('.chkInventory').checked && VoucherId === 7) {

                    tbody += 'Item Details :-';
                    tbody += '<table class="table">';
                    let ItemData = ItemDetails.filter(TItem => TItem.VoucherTxId == VoucherTxId);
                    for (var k = 0; k < ItemData.length; k++) {
                        var Vitem = ItemData[k];

                        tbody += '<tr>';
                        tbody += '<td>' + Vitem.ItemName + '</td>';
                        tbody += '<td>' + Vitem.Quantity + '</td>';
                        tbody += '<td>' + Vitem.Rate + ' (' + Vitem.UNIT + ')</td>';
                        tbody += '<td class="RightAlign">' + Vitem.Amount + '</td>';
                        tbody += '</tr>';
                    }
                    tbody += ' </table>';
                }
                if (document.querySelector('.chkBillByBill').checked) {

                    tbody += 'Bill By Bill Details :-';
                    tbody += '<table class="table">';
                    let BillByBillData = BillByBillDetails.filter(BBB => BBB.VoucherTxId == VoucherTxId);
                    for (var l = 0; l < BillByBillData.length; l++) {
                        var BItem = BillByBillData[l];

                        tbody += '<tr>';
                        tbody += '<td>' + BItem.BillByBillRefType + '</td>';
                        tbody += '<td>' + BItem.BillByBillRefNo + '</td>';
                        tbody += '<td>' + BItem.BillByBillTxDate + '</td>';
                        tbody += '<td>' + BItem.BillByBillTxAmt + '  ' + BItem.AmtType + '</td>';
                        tbody += '</tr>';
                    }
                    tbody += ' </table>';
                }

                tbody += ' </div>';
                tbody += '</td>';

                tbody += '<td>' + item.VoucherName + '</td>';
                tbody += '<td>' + item.VoucherTxNo + '</td>';
                tbody += '<td class="RightAlign DebitAmt">' + parseFloat(item.DrAmt).toFixed(2) + '</td>';
                tbody += '<td class="RightAlign CreditAmt">' + parseFloat(item.CrAmt).toFixed(2) + '</td>';

                totalDr = eval(eval(totalDr) + eval(item.DrAmt));
                totalCr = eval(eval(totalCr) + eval(item.CrAmt));
                RowOpening = eval(eval(Opening) + eval(LedgerTxAmt));
              

                tbody += '<td class="CenterAlign">';
                tbody += ' <a href="javascript:myCustomView(' + VoucherTxId + ', ' + VoucherId + ')"><i class=" ri-eye-line"></i></a>   ';
                tbody += ' <a href="javascript:myCustomPrint(' + VoucherTxId + ', ' + VoucherId + ')"><i class="ri-printer-line"></i></a>';
                tbody += '</td>';
                tbody += '</tr>';
            }
            VoucherTxId = '';
        }

    } else {
        tbody = '<tr><td colspan="4">No Record Found!</td></tr>';

    }

    tfoot += '<tr>';
    tfoot += '<td></td>';
    tfoot += '<td></td>';
    tfoot += '<td  class="CenterAlign"><b>	Total :</b></td>';
    tfoot += '<td></td>';
    tfoot += '<td class="RightAlign DebitAmt"><b>' + parseFloat(totalDr).toFixed(2) + '</b></td>';

    tfoot += '<td class="RightAlign CreditAmt"><b>' + parseFloat(totalCr).toFixed(2) + '</b></td>';
    

    tfoot += '<td></td>';
    tfoot += '</tr>';
    // Insert the constructed tbody into the table
    $('#tblLedgerDetailsBody').html(tbody);
    $('#tblLedgerDetailsFoot').html(tfoot);


    if (chkDebitAmt === '0') {
        $(".DebitAmt").hide();
    }
    if (chkCreditAmt === '0') {
        $(".CreditAmt").hide();
    }
  
    $(".dailyBreakup").hide();
    $(".VoucherDetailedView").hide();
    $(".VoucherCondensedView").show();

    if (document.getElementById('HFVoucherDetailedView').value === '1') {
        $(".VoucherDetailedView").show();
        $(".VoucherCondensedView").hide();
      

    }
}

function myCustomView(VoucherTxId, VoucherId) {
    RedirectMethod(VoucherTxId, VoucherId, "VoucherView");

}
function myCustomPrint(VoucherTxId, VoucherId) {
    var url = '';

    url = "/RptDayBookSingleDate/PrintVoucher?VoucherTxId=" + VoucherTxId;

    // Open the URL in a new window
    if (url) {
        window.open(url, '_blank');
    } else {
        alert('Invalid VoucherId');
    }
   
}
function RedirectMethod(VoucherTxId, VoucherId, ViewName) {
    var baseUrl = "/"; 

    var url = '';
    var viewUrl = ViewName;  // Assuming ViewName is already correct

    if (VoucherId === 1) {
        url = baseUrl + "TrnPaymentVoucher/" + viewUrl + "?VoucherTxId=" + VoucherTxId;
    }
    else if (VoucherId === 2) {
        url = baseUrl + "TrnReceiptVoucher/" + viewUrl + "?VoucherTxId=" + VoucherTxId;
    }
    else if (VoucherId === 3) {
        url = baseUrl + "TrnJournalVoucher/" + viewUrl + "?VoucherTxId=" + VoucherTxId;
    }
    else if (VoucherId === 4) {
        url = baseUrl + "TrnContraVoucher/" + viewUrl + "?VoucherTxId=" + VoucherTxId;
    }
    else if (VoucherId === 5) {
        url = baseUrl + "TrnServicePurchaseVoucher/" + viewUrl + "?VoucherTxId=" + VoucherTxId;
    }
    else if (VoucherId === 7) {
        url = baseUrl + "TrnGoodsPurchaseVoucher/" + viewUrl + "?VoucherTxId=" + VoucherTxId;
    }

    // Open the URL in a new window
    if (url) {
        window.open(url, '_blank');
    } else {
        alert('Invalid VoucherId');
    }
}

//$(document).on('click', '.SearchDailyBreakupView', function () {
//    debugger;
//    var LedgerID = document.getElementById('LedgerHeadId').value;
//    var FromDate = document.getElementById('FromDate').value;
//    var ToDate = document.getElementById('ToDate').value;
//    var msg = "";


//    if (FromDate === "") {
//        msg = "Please select required fields";
//    }
//    else if (ToDate === "") {
//        msg = "Please select required fields";
//    }
//    else if (LedgerID === "") {
//        msg = "Please select required fields";
//    }
//    else if (LedgerID === "0") {
//        msg = "Please select required fields";
//    }
//    if (msg === "") {


//        $.ajax({
//            url: "/RptDetailedDayBook/GeteDayBookDailyBreakup",
//            type: "GET",
//            data: {FromDate: FromDate, ToDate: ToDate },
//            success: function (result) {
//                debugger;
//                var tbody = '';
//                var jsonData1 = JSON.parse(result);

//                //var Opening = document.getElementById('HFOpeningBalance').value;

//                if (jsonData1 && jsonData1.Table) {
//                    if (jsonData1.Table.length > 0) {
//                        for (var i = 0; i < jsonData1.Table.length; i++) {
//                            var item = jsonData1.Table[i];

//                            var RowOpening = 0.00;
//                            var LedgerTxAmt = 0.00;
//                            LedgerTxAmt = parseFloat(item.LedgerTxAmt).toFixed(2)

//                            tbody += '<tr>';
//                            tbody += '<td>' + item.TrnDate + '</td>';
//                            tbody += '<td class="RightAlign">' + parseFloat(item.DebitAmt).toFixed(2) + '</td>';
//                            tbody += '<td class="RightAlign">' + parseFloat(item.CreditAmt).toFixed(2) + '</td>';
                          
//                            tbody += '</tr>';
//                        }

//                    } else {
//                        tbody = '<tr><td colspan="4">No Record Found!</td></tr>';

//                    }
//                    $('#tbldailyBreakupBody').html(tbody);
//                    $(".dailyBreakup").show();
//                    $(".ledgerTransaction").hide();

//                }
//            },
//            error: function (xhr, StatusCode, error) {

//                Swal.fire("Warning", "Unable to fetching Ledger Details", "warning");
//            }
//        });
//    }
//    else
//        Swal.fire("Warning", msg, "warning");

//});