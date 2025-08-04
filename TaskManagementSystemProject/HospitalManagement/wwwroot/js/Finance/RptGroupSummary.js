window.onload = function () {
    $(".DivGrid").hide();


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
    var errormsg = "";
    errormsg += validateField(document.getElementById('FromDate')) ? "" : "FromDate /n";
    errormsg += validateField(document.getElementById('ToDate')) ? "" : "ToDate /n";
    errormsg += validateField(GroupHeadId) ? "" : "GroupHeadId /n";
    errormsg += validateField(OISTypeId) ? "" : "OISTypeId /n";
    if (document.getElementById('OISTypeId').value === "1") {
        errormsg += validateField(OfficeId) ? "" : "OfficeId /n";
    }
    else if (document.getElementById('OISTypeId').value === "2") {
        errormsg += validateField(InstituteId) ? "" : "InstituteId /n";
    }
    else if (document.getElementById('OIStypeId').value === "3") {
        errormsg += validateField(SchoolId) ? "" : "SchoolId /n";
    }



    var FromDate = document.getElementById('FromDate').value;
    var ToDate = document.getElementById('ToDate').value;
    //var officeIds = ($("#OfficeId").val());
    //var oISTypeId = ($("#OISTypeId").val());
    //var ledgerIds = ($("#LedgerId").val());
    var officeIds = document.getElementById('OfficeId').value;
    var oISTypeId = document.getElementById('OISTypeId').value;
    var groupHeadId = document.getElementById('GroupHeadId').value;
    var dropdown = document.getElementById("GroupHeadId");
    var selectedOption = dropdown.options[dropdown.selectedIndex];
    var groupHeadName = selectedOption.text;
    var msg = "";

    document.getElementById('spnDate').innerHTML = '';
    document.getElementById('spnOpeningBalD').innerHTML = '';
    document.getElementById('spnGroupSummaryD').innerHTML = '';


    //$(".dailyBreakup").hide();
    //$(".VoucherCondensedView").hide();



    if (errormsg === "") {

        document.getElementById('spnDate').innerHTML = FromDate + ' To ' + ToDate;
        //document.getElementById('spnDate').innerHTML = groupHeadName + '( '+FromDate + ' - ' + ToDate +' )';
        ViewGroupDetails(groupHeadId, groupHeadName);
        //$.ajax({
        //    url: "/RptGroupSummary/GetGroupSummaryGroupData",
        //    type: "GET",
        //    data: { FromDate: FromDate, ToDate: ToDate, OISTypeId: oISTypeId, OfficeIds: officeIds, GroupHeadId: groupHeadId, Condition: 0 },
        //    success: function (response) {


        //        if (response == "OK") {
        //            debugger;
        //            $(".DivGrid").show();
        //            RefreshGrid();
        //            $(".divGroup").show();
        //            $(".divLedger").hide();
        //            $(".divMonth").hide();
        //            $(".divDayBook").hide();

        //        } else {
        //            $(".DivGrid").hide();
        //            $(".divGroup").hide();
        //            $(".divLedger").hide();
        //            $(".divMonth").hide();
        //            $(".divDayBook").hide();
                    
        //            Swal.fire("Warning", "Record Not Found.", "warning");
        //            RefreshGrid();
        //        }
        //    },
        //    error: function (xhr, StatusCode, error) {

        //        Swal.fire("Warning", "Unable to fetching  Details", "warning");
        //    }
        //});
    }
    else
        Swal.fire("Warning", msg, "warning");

});
function divHideshowOISTypewise() {
    debugger;
    var a = document.getElementById("OISTypeId").value;
    if (a === "1") {

        $("#OfficeTypediv").show();
        $("#Officediv").show();
        $("#Schooldiv").hide();
        $("#Institutediv").hide();
        BindOfficeType(a, 0);
    }
    else if (a === "2") {

        $("#OfficeTypediv").show();
        $("#Officediv").hide();
        $("#Schooldiv").hide();
        $("#Institutediv").show();
        BindOfficeType(a, 0);
    }
    else if (a === "3") {

        $("#OfficeTypediv").hide();
        $("#Officediv").hide();
        $("#Institutediv").hide();
        $("#Schooldiv").show();
        BindSchool();

    }

}
function BindOfficeByTypeID(Id) {
    debugger;
    var OISTypeID = document.getElementById("OISTypeId").value;
    let Officelist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/FinanceDropdown/BindOfficeByTypeID",
            data: { OfficeTypeId: Id, OISTypeId: OISTypeID },
            success: function (response) {

                $.each(response, function (i, v) {
                    Officelist += "<option value=" + v.StrId + ">" + v.Name + "</option>";
                });

                if (OISTypeID === "1") {
                    $("#OfficeId").html(Officelist);
                }
                else if (OISTypeID === "2") {
                    $("#InstituteId").html(Officelist);
                }
                //}

            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function cellTemplate(cellElement, cellInfo) {
    cellElement[0].innerHTML = "<a href='javascript:ViewGroupDetails(" + (cellInfo.value) + ")' >" + cellInfo.value + "</a>";
}
function ViewGroupDetails(GroupHeadId1, GroupHeadName) {
    debugger;
    var errormsg = "";
    //errormsg += validateField(FromDate) ? "" : "FromDate /n";
    //errormsg += validateField(ToDate) ? "" : "ToDate /n";
    errormsg += validateField(GroupHeadId) ? "" : "GroupHeadId /n";
    errormsg += validateField(OISTypeId) ? "" : "OISTypeId /n";
    if (document.getElementById('OISTypeId').value === "1") {
        errormsg += validateField(OfficeId) ? "" : "OfficeId /n";
    }
    else if (document.getElementById('OISTypeId').value === "2") {
        errormsg += validateField(InstituteId) ? "" : "InstituteId /n";
    }
    else if (document.getElementById('OIStypeId').value === "3") {
        errormsg += validateField(SchoolId) ? "" : "SchoolId /n";
    }



    var FromDate = document.getElementById('FromDate').value;
    var ToDate = document.getElementById('ToDate').value;
    //var officeIds = ($("#OfficeId").val());
    //var oISTypeId = ($("#OISTypeId").val());
    //var ledgerIds = ($("#LedgerId").val());
    var officeIds = document.getElementById('OfficeId').value;
    var oISTypeId = document.getElementById('OISTypeId').value;
    var groupHeadId = GroupHeadId1;
    var groupHeadName = GroupHeadName;
    var msg = "";

    document.getElementById('spnDate').innerHTML = '';
    document.getElementById('spnOpeningBalD').innerHTML = '';





    if (errormsg === "") {

        document.getElementById('spnDate').innerHTML = FromDate + ' To ' + ToDate;
        

        $.ajax({
            url: "/RptGroupSummary/GetGroupSummaryGroupData",
            type: "GET",
            data: { FromDate: FromDate, ToDate: ToDate, OISTypeId: oISTypeId, OfficeIds: officeIds, GroupHeadId: groupHeadId, Condition: 1 },
            success: function (response) {


                if (response == "OK") {
                    debugger;
                    $(".DivGrid").show();
                    $(".divLedger").hide();
                    $(".divMonth").hide();
                    $(".divDayBook").hide();
                    document.getElementById('spnGroupSummaryD').innerHTML = groupHeadName + '( ' + FromDate + ' - ' + ToDate + ' )';
                    RefreshGrid();
                    $(".divGroup").show();
                    $(".divMonth").hide();
                    $(".divDayBook").hide();
                    $(".divLedger").hide();

                }
                else if (response == "OKK") {
                    debugger;
                    $(".DivGrid").show();
                    $(".divGroup").hide();
                    $(".divMonth").hide();
                    $(".divDayBook").hide();
                    document.getElementById('spnGroupSummaryD').innerHTML = groupHeadName + '( ' + FromDate + ' - ' + ToDate + ' )';
                    RefreshGrid1();
                    $(".divLedger").show();
                    $(".divGroup").hide();
                    $(".divMonth").hide();
                    $(".divDayBook").hide();

                }
                else if (response == "OKKK") {
                    debugger;
                    $(".DivGrid").show();
                    $(".divMonth").hide();
                    $(".divDayBook").hide();
                    document.getElementById('spnGroupSummaryD').innerHTML = groupHeadName + '( ' + FromDate + ' - ' + ToDate + ' )';
                    RefreshGrid();
                    $(".divGroup").show();
                    RefreshGrid1();
                    $(".divLedger").show();

                }
                else {
                    $(".DivGrid").hide();
                   
                    $(".divMonth").hide();
                    $(".divDayBook").hide();
                    $(".divLedger").hide();
                    Swal.fire("Warning", "Record Not Found.", "warning");
                    //RefreshGrid();
                }
            },
            error: function (xhr, StatusCode, error) {

                Swal.fire("Warning", "Unable to fetching  Details", "warning");
            }
        });
    }
    else
        Swal.fire("Warning", msg, "warning");

}

function ViewLedgerDetails(LedgerId1,LedgerName) {
    debugger;
    var errormsg = "";
    //errormsg += validateField(FromDate) ? "" : "FromDate /n";
    //errormsg += validateField(ToDate) ? "" : "ToDate /n";
    errormsg += validateField(GroupHeadId) ? "" : "GroupHeadId /n";
    errormsg += validateField(OISTypeId) ? "" : "OISTypeId /n";
    if (document.getElementById('OISTypeId').value === "1") {
        errormsg += validateField(OfficeId) ? "" : "OfficeId /n";
    }
    else if (document.getElementById('OISTypeId').value === "2") {
        errormsg += validateField(InstituteId) ? "" : "InstituteId /n";
    }
    else if (document.getElementById('OIStypeId').value === "3") {
        errormsg += validateField(SchoolId) ? "" : "SchoolId /n";
    }



    var FromDate = document.getElementById('FromDate').value;
    var ToDate = document.getElementById('ToDate').value;
    //var officeIds = ($("#OfficeId").val());
    //var oISTypeId = ($("#OISTypeId").val());
    //var ledgerIds = ($("#LedgerId").val());
    var officeIds = document.getElementById('OfficeId').value;
    var oISTypeId = document.getElementById('OISTypeId').value;
    // var groupHeadId = GroupHeadId;
    var ledgerId = LedgerId1;
    var ledgerName = LedgerName
    var msg = "";

    document.getElementById('spnDate').innerHTML = '';
    document.getElementById('spnOpeningBalD').innerHTML = '';





    if (errormsg === "") {

        document.getElementById('spnDate').innerHTML = FromDate + ' To ' + ToDate;
        

        $.ajax({
            url: "/RptGroupSummary/GetLedgerDetailsMonthwiseGroupData",
            type: "GET",
            data: { FromDate: FromDate, ToDate: ToDate, OISTypeId: oISTypeId, OfficeIds: officeIds, LedgerId: ledgerId },
            success: function (response) {


                if (response.StatusCode == "OK") {
                    debugger;
                    $(".DivGrid").show();
                    $(".divLedger").hide();
                    $(".divDayBook").hide();
                   
                    $(".divGroup").hide();
                    document.getElementById('spnGroupSummaryD').innerHTML = ledgerName + '( ' + FromDate + ' - ' + ToDate + ' )' + '<span style="color:#d03535;"> Opening Bal. : ' + response.Result1 + ' Dr </span>';
                    /*document.getElementById('spnMonthOpeningBal').innerHTML = 'Opening Balance : ' + response.Result1;*/
                    RefreshGrid2(response.Result);
                    $(".divMonth").show();


                }
                else {


                    
                    $(".divGroup").hide();
                    $(".divMonth").hide();
                    $(".divDayBook").hide();
                   

                    Swal.fire("Warning", "Record Not Found.", "warning");
                    //RefreshGrid2();
                }

            },
            error: function (xhr, StatusCode, error) {

                Swal.fire("Warning", "Unable to fetching  Details", "warning");
            }
        });
    }
    else
        Swal.fire("Warning", msg, "warning");

}


//DayBook Details Start//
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
function ViewDetails(MonthId, LedgerId,MonthName) {
    debugger;
    $(".dailyBreakup").hide();
    $(".ledgerTransaction").show();

    var monthId = MonthId;
    var ledgerId = LedgerId;
    var monthName = MonthName;
    var ledgerName = document.getElementById('spnGroupSummaryD').innerHTML.split('(')
    var msg = "";
    var fromDate = document.getElementById('FromDate').value;
    document.getElementById('spnDate').innerHTML = '';
    document.getElementById('spnOpeningBalD').innerHTML = '';
    //var officeIds = ($("#OfficeId").val());
    var officeIds = document.getElementById('OfficeId').value;
    

    $(".dailyBreakup").hide();
    $(".VoucherCondensedView").hide();

    if (FromDate === "") {
        msg = "Please select required fields";
    }
    else if (ToDate === "") {
        msg = "Please select required fields";
    }

    if (msg === "") {

        document.getElementById('spnDate').innerHTML = fromDate + ' To ' + ToDate;
        
        $.ajax({
            url: "/RptGroupSummary/GetDayBookDetails",
            type: "GET",
            data: { MonthId: monthId, FromDate: fromDate, LedgerId: ledgerId, OISCodeS: officeIds },
            success: function (result) {
                var jsonData = JSON.parse(result);

                if (jsonData && jsonData.Table && jsonData.Table.length > 0) {

                    $(".DivGrid").show();
                    BindDayBookData(jsonData.Table, jsonData.Table1, jsonData.Table2, jsonData.Table3)
                    document.getElementById('spnGroupSummaryD').innerHTML = ledgerName[0] + '( Month :' + monthName + ' )';
                    $(".divGroup").hide();
                    $(".divLedger").hide();
                    $(".divMonth").hide();
                    $(".divDayBook").show();
                    document.getElementById('HFSearchResult').value = "1";
                }
                else {
                    $(".divGroup").hide();
                    $(".divLedger").hide();
                    
                    $(".divDayBook").hide();
                    Swal.fire("Warning", "Record Not Found.", "warning");
                }
            },
            error: function (xhr, StatusCode, error) {

                Swal.fire("Warning", "Unable to fetching  Details", "warning");
            }
        });
    }
    else
        Swal.fire("Warning", msg, "warning");

}
function BindDayBookData(jsonData, VoucherDetails, ItemDetails, BillByBillDetails) {

    var tbody = '';
    var tfoot = '';

    var chkDebitAmt = '0';
    var chkCreditAmt = '0';
    // var chkClosingBal = '0';
    $(".DebitAmt").show();
    $(".CreditAmt").show();
    // $(".ClosingBal").show();


    if (document.querySelector('.chkTransactionAmt').checked) {
        chkDebitAmt = '1';
    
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
                //tbody += ' <a href="javascript:myCustomPrint(' + VoucherTxId + ', ' + VoucherId + ')"><i class="ri-printer-line"></i></a>';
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
//DayBook Details End//
