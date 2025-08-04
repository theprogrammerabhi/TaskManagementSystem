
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
        //$(".Narration").hide();
        //if (document.querySelector('.chkNarration').checked) {
        //	$(".Narration").show();
        //}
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
    $(".dailyBreakup").hide();
    $(".ledgerTransaction").show();
    var LedgerID = document.getElementById('LedgerHeadId').value;
    var FromDate = document.getElementById('FromDate').value;
    var ToDate = document.getElementById('ToDate').value;
    var msg = "";
    document.getElementById('spnLedgerName').innerHTML = '';
    document.getElementById('spnDate').innerHTML = '';
    document.getElementById('spnOpeningBalD').innerHTML = '';
    document.getElementById('HFOpeningBalance').value = "0";

    $(".dailyBreakup").hide();
    $(".VoucherCondensedView").hide();
    
    if (FromDate === "") {
        msg = "Please select required fields";
    }
    else if (ToDate === "") {
        msg = "Please select required fields";
    }
    else if (LedgerID === "") {
        msg = "Please select required fields";
    }
    else if (LedgerID === "0") {
        msg = "Please select required fields";
    }
    if (msg === "") {
        document.getElementById('spnLedgerName').innerHTML = $("#LedgerHeadId option:selected").text();



        document.getElementById('spnDate').innerHTML = FromDate + ' To ' + ToDate;

        $.ajax({
            url: "/RptLedger/GetLedgerDetails",
            type: "GET",
            data: { LedgerID: LedgerID, FromDate: FromDate, ToDate: ToDate },
            success: function (result) {
                var jsonData = JSON.parse(result);

                if (jsonData && jsonData.Table && jsonData.Table.length > 0) {

                    $(".DivGrid").show();
                    BindLedgerData(jsonData.Table, jsonData.Table1, jsonData.Table2)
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
function BindLedgerData(jsonData, VoucherDetails, ItemDetails) {

    var tbody = '';
    var tfoot = '';

    var chkDebitAmt = '0';
    var chkCreditAmt = '0';
    var chkClosingBal = '0';
    $(".DebitAmt").show();
    $(".CreditAmt").show();
    $(".ClosingBal").show();


    if (document.querySelector('.chkDebitAmt').checked) {
        chkDebitAmt = '1';
    }
    if (document.querySelector('.chkCreditAmt').checked) {
        chkCreditAmt = '1';
    }
    if (document.querySelector('.chkClosingBal').checked) {
        chkClosingBal = '1';
    }

    var itemFirstrow = jsonData[0];
    var Opening = 0.00;
    var totalCr = 0.00;
    var totalDr = 0.00;
    var VoucherTxId = '';
    var VoucherId = '';

    if (document.querySelector('.chkOpeningBal').checked) {
        Opening = parseFloat(itemFirstrow.Opening).toFixed(2);

        document.getElementById('HFOpeningBalance').value = Opening;

        tbody += '<tr class="ClosingBal">';
        tbody += '<td></td>';
        tbody += '<td><b>Opening Balance</b></td>';
        tbody += '<td></td>';
        tbody += '<td></td>';
        tbody += '<td class="RightAlign DebitAmt"></td>';
        tbody += '<td class="RightAlign CreditAmt"></td>';

        if (parseFloat(Opening).toFixed(2) < 0) {

            tbody += '<td class="RightAlign"><b>' + parseFloat(Math.abs(Opening)).toFixed(2) + ' Dr</b></td>';
            document.getElementById('spnOpeningBalD').innerHTML = '<b>Opening Bal. : </b>' + parseFloat(Math.abs(Opening)).toFixed(2) + ' Dr';
        }
        else {

            tbody += '<td class="RightAlign ClosingBal"><b>' + parseFloat(Math.abs(Opening)).toFixed(2) + ' Cr</b></td>';

            document.getElementById('spnOpeningBalD').innerHTML = '<b>Opening Bal. : </b>' + parseFloat(Math.abs(Opening)).toFixed(2) + ' Cr';
        }
        tbody += '<td></td>';
        tbody += '</tr>';
    }




    if (jsonData.length > 0) {
        for (var i = 0; i < jsonData.length; i++) {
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
                tbody += '<td>' + item.VoucherDate + '</td>';

                tbody += '<td><span class="VoucherCondensedView">' + item.LedgerName + '</span>'

                tbody += '<div class="VoucherDetailedView">';
                tbody += '<table class="table table-hover table-bordered table-wrap">';
                if (document.querySelector('.chkOppositeLedger').checked) {
                    let VoucherData = VoucherDetails.filter(Voucher => Voucher.VoucherTxId == VoucherTxId);
                    for (var j = 0; j < VoucherData.length; j++) {
                        var Vitem = VoucherData[j];

                        tbody += '<tr>';
                        tbody += '<td>' + Vitem.LedgerName + '</td>';
                        tbody += '<td class="RightAlign">' + Vitem.LedgerTxAmt + '</td>';
                        tbody += '</tr>';

                    }
                }



                if (document.querySelector('.chkNarration').checked) {

                    tbody += '<tr class="Narration">';
                    tbody += '<td colspan="2">Narration : ' + item.VoucherNarration + '</td>';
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

                tbody += ' </div>';
                tbody += '</td>';

                tbody += '<td>' + item.VoucherName + '</td>';
                tbody += '<td>' + item.VoucherTxNo + '</td>';
                tbody += '<td class="RightAlign DebitAmt">' + parseFloat(item.DrAmt).toFixed(2) + '</td>';
                tbody += '<td class="RightAlign CreditAmt">' + parseFloat(item.CrAmt).toFixed(2) + '</td>';

                totalDr = eval(eval(totalDr) + eval(item.DrAmt));
                totalCr = eval(eval(totalCr) + eval(item.CrAmt));
                RowOpening = eval(eval(Opening) + eval(LedgerTxAmt));
                Opening = RowOpening

                if (parseFloat(Opening).toFixed(2) < 0) {
                    tbody += '<td class="RightAlign ClosingBal">' + parseFloat(Math.abs(RowOpening)).toFixed(2) + ' Dr</td>';
                }
                else {
                    tbody += '<td class="RightAlign ClosingBal">' + parseFloat(Math.abs(RowOpening)).toFixed(2) + ' Cr</td>';
                }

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
    if (parseFloat(Opening).toFixed(2) < 0)
        tfoot += '<td class="RightAlign ClosingBal"><b>' + parseFloat(Math.abs(Opening)).toFixed(2) + ' Dr</b></td>';
    else
        tfoot += '<td class="RightAlign ClosingBal"><b>' + parseFloat(Math.abs(Opening)).toFixed(2) + ' Cr</b></td>';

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
    if (chkClosingBal === '0') {
        $(".ClosingBal").hide();
    }
    $(".dailyBreakup").hide();
    $(".VoucherDetailedView").hide();
    $(".VoucherCondensedView").show();

    if (document.getElementById('HFVoucherDetailedView').value === '1') {
        $(".VoucherDetailedView").show();
        $(".VoucherCondensedView").hide();
        //$(".Narration").hide();
        //if (document.querySelector('.chkNarration').checked) {
        //	$(".Narration").show();
        //}

    }
}

function myCustomView(VoucherTxId, VoucherId) {
    RedirectMethod(VoucherTxId, VoucherId, "VoucherView");

}
function myCustomPrint(VoucherTxId, VoucherId) {
    window.open('@Url.Action("PrintVoucher", "RptDayBookSingleDate", new { VoucherTxId = "__ID__" })'.replace("__ID__", VoucherTxId), '_blank');
}
function RedirectMethod(VoucherTxId, VoucherId, ViewName) {
    if (VoucherId === 1) {
        window.open('@Url.Action("ViewName", "TrnPaymentVoucher", new { VoucherTxId = "ID" })'.replace("ID", VoucherTxId).replace("ViewName", ViewName), '_blank');

    }
    else if (VoucherId === 2) {
        window.open('@Url.Action("ViewName", "TrnReceiptVoucher", new { VoucherTxId = "ID" })'.replace("ID", VoucherTxId).replace("ViewName", ViewName), '_blank');

    }
    else if (VoucherId === 3) {
        window.open('@Url.Action("ViewName", "TrnJournalVoucher", new { VoucherTxId = "ID" })'.replace("ID", VoucherTxId).replace("ViewName", ViewName), '_blank');

    }
    else if (VoucherId === 4) {
        window.open('@Url.Action("ViewName", "TrnContraVoucher", new { VoucherTxId = "ID" })'.replace("ID", VoucherTxId).replace("ViewName", ViewName), '_blank');

    }
    else if (VoucherId === 5) {
        window.open('@Url.Action("ViewName", "TrnServicePurchaseVoucher", new { VoucherTxId = "ID" })'.replace("ID", VoucherTxId).replace("ViewName", ViewName), '_blank');

    }
    else if (VoucherId === 7) {
        window.open('@Url.Action("ViewName", "TrnGoodsPurchaseVoucher", new { VoucherTxId = "ID" })'.replace("ID", VoucherTxId).replace("ViewName", ViewName), '_blank');

    }

}
$(document).on('click', '.SearchDailyBreakupView', function () {
    debugger;
    var LedgerID = document.getElementById('LedgerHeadId').value;
    var FromDate = document.getElementById('FromDate').value;
    var ToDate = document.getElementById('ToDate').value;
    var msg = "";


    if (FromDate === "") {
        msg = "Please select required fields";
    }
    else if (ToDate === "") {
        msg = "Please select required fields";
    }
    else if (LedgerID === "") {
        msg = "Please select required fields";
    }
    else if (LedgerID === "0") {
        msg = "Please select required fields";
    }
    if (msg === "") {


        $.ajax({
            url: "/RptLedger/GetLedgerDailyBreakup",
            type: "GET",
            data: { LedgerID: LedgerID, FromDate: FromDate, ToDate: ToDate },
            success: function (result) {
                debugger;
                var tbody = '';
                var jsonData1 = JSON.parse(result);

                var Opening = document.getElementById('HFOpeningBalance').value;
            
                if (jsonData1 && jsonData1.Table) {
                    if (jsonData1.Table.length > 0) {
                        for (var i = 0; i < jsonData1.Table.length; i++) {
                            var item = jsonData1.Table[i];

                            var RowOpening = 0.00;
                            var LedgerTxAmt = 0.00;
                            LedgerTxAmt = parseFloat(item.LedgerTxAmt).toFixed(2)
                          
                            tbody += '<tr>';
                            tbody += '<td>' + item.TrnDate + '</td>';
                            tbody += '<td class="RightAlign">' + parseFloat(item.DebitAmt).toFixed(2) + '</td>';
                            tbody += '<td class="RightAlign">' + parseFloat(item.CreditAmt).toFixed(2) + '</td>';
                            RowOpening = eval(eval(Opening) + eval(LedgerTxAmt));
                            Opening = RowOpening
                            if (parseFloat(Opening).toFixed(2) < 0) {
                                tbody += '<td class="RightAlign ClosingBal">' + parseFloat(Math.abs(RowOpening)).toFixed(2) + ' Dr</td>';
                            }
                            else {
                                tbody += '<td class="RightAlign ClosingBal">' + parseFloat(Math.abs(RowOpening)).toFixed(2) + ' Cr</td>';
                            }
                            tbody += '</tr>';
                        }

                    } else {
                        tbody = '<tr><td colspan="4">No Record Found!</td></tr>';

                    }
                    $('#tbldailyBreakupBody').html(tbody);
                    $(".dailyBreakup").show();
                    $(".ledgerTransaction").hide();
                   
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