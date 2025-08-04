$(document).ready(function () {
   
    //BindCustomDate('VoucherDate', new Date());
    document.getElementById("VoucherDate").value = document.getElementById("DbVoucherDate").value;
    // $("#CrDrType").val("2");
    SelectCustomValue("CrDrType", document.getElementById("FirstTrnType").value);

    $("#CrDrType").prop("disabled", true);

    $(document).on('click', '.LedgerTxView', function () {
        var ledgerMaintainTypeId = $(this).data('ledger-maintain-type-id');
        var ledgerRowId = $(this).data('ledger-row-id');
        var voucherUniqNumber = $(this).data('voucher-uniq-number');
        var ledgerId = $(this).data('ledger-id');

        ViewMaintainTypeModal(ledgerMaintainTypeId, ledgerRowId, voucherUniqNumber, ledgerId);
    });
    $(document).on('click', '.LedgerTxDlt', function () {
        var ledgerRowId = $(this).data('ledger-row-id');
        var voucherUniqNumber = $(this).data('voucher-uniq-number');

        DeleteLedgerData(ledgerRowId, voucherUniqNumber)
    });
    $(document).on('click', '.LedgerTxEdt', function () {
        var ledgerRowId = $(this).data('ledger-row-id');
        var voucherUniqNumber = $(this).data('voucher-uniq-number');
        var maintaintypeId = $(this).data('ledger-maintain-type-id');
        var LedgerId = $(this).data('ledger-id');
        var LedgerAmt = $(this).data('transaction-amt');
        var TrnSide = $(this).data('transaction-side');

        OpenPopupForEdit(maintaintypeId, ledgerRowId, voucherUniqNumber, LedgerId, LedgerAmt, TrnSide)
    });
    $(document).on('click', '.CostEditdlt', function () {

        var ledgerRowId = $(this).data('ledger-row-id');
        DeleteEditCostCenter(ledgerRowId)
    });
    $(document).on('click', '.CostCreatedlt', function () {
        var ledgerRowId = $(this).data('ledger-row-id');
        DeleteCostCenter(ledgerRowId)
    });
    $(document).on('click', '.btnEditBillAdd', function () {
        AddEditBillByBill();
    });
    $(document).on('click', '.DeleteEditCheque', function () {
        var ChequeId = $(this).data('ledger-tempcheque-tx-id');
        var ledgerId = $(this).data('ledger-id');
        var LedgerRowId = $(this).data('ledger-row-id');
        DeleteEditCheque(ChequeId, ledgerId, LedgerRowId)
    });
    $(document).on('click', '.DeleteCreateCheque', function () {
        var ChequeId = $(this).data('ledger-tempcheque-tx-id');
        var ledgerId = $(this).data('ledger-id');
        var LedgerRowId = $(this).data('ledger-row-id');
        DeleteCreateCheque(ChequeId, ledgerId, LedgerRowId)
    });
    $(document).on('click', '.DeleteCreateBillByBill', function () {
        var TempBillId = $(this).data('ledger-tempbill-tx-id');
        DeleteCreateBillByBill(TempBillId)
    });
    $(document).on('click', '.DeleteEditBillByBill', function () {
        var TempBillId = $(this).data('ledger-tempbill-tx-id');
        var ledgerId = $(this).data('ledger-id');
        var LedgerRowId = $(this).data('row-id');
        DeleteEditBillByBill(TempBillId, ledgerId, LedgerRowId)
    });
    $(document).on('click', '.SaveVoucherData', function () {
        SaveVoucherData();
    });
    $(document).on('click', '.EditVoucherData', function () {
        EditVoucherData();
    });

    $(document).on('click', '.btnAdd', function () {

        AddLedgerRecord();
    });

    if (document.getElementById('LedgerRowId').value != "1") {

        GetTempLedgerData(document.getElementById('VoucherUniqNumber').value);
    }

    $(document).on('change', '.LedgerHeadId', function () {
        var LedgerId = $(this).val();
        GetLedgerOpeningBalance(LedgerId);
       
    });
    $(document).on('change', '.PartyLedgerHeadId', function () {
        var PartyLedgerId = $(this).val();
        GetPartyDetails(PartyLedgerId);
    });

    $(document).on("change", '.IsPartyDetails', function () {
        if ($(this).prop("checked")) {
            $(".PartyDetails").css("display", "block");
            document.getElementById('HfIsPartyDetails').value = true;

        } else {
            document.getElementById("PartyLedgerId").selectedIndex = 0;;
            document.getElementById("PartyAddress").value = "";
            document.getElementById("State").value = "";
            document.getElementById("RegistrationType").value = "";
            document.getElementById("GSTNo").value = "";
            document.getElementById('HfIsPartyDetails').value = false;
            $(".PartyDetails").css("display", "none");

        }
    });
    $(document).on("change", '#VoucherDate', function () {
        GetVoucherEditStatus();
    });
    GetVoucherEditStatus();
});
let currLedgerMaintainType = "";
function OpenBillByBillPopup() {
    $.ajax({
        url: "/FinanceCommon/OpenBillByBillPopup",
        type: "GET",
        data: {},
        success: function (result) {
            $("#MaintainTypeModalContent").html(result);
            $("#MaintainTypeModal").modal("show");
            $("#BillByBillRefTypeId").select2();
            document.getElementById("BillByBillTxAmt").value = parseFloat(document.getElementById("Amount").value).toFixed(2);
            ClearSelection("BillCrDr", document.getElementById("CrDrType").value)
        },
        error: function (xhr, status, error) {
            console.error("Error loading cost center data:", error);
        }
    });
}
function OpenCostCenterPopup() {
    $.ajax({
        url: "/FinanceCommon/OpenCostCenterPopup",
        type: "GET",
        data: {},
        success: function (result) {
            $("#MaintainTypeModalContent").html(result);
            $("#MaintainTypeModal").modal("show");
            $("#CostCenterCategoryId").select2();
            $("#CostCenterSubCategoryId").select2();
            // $("#RowId").val(rowid);
            document.getElementById("CostCenterTxAmt").value = parseFloat(document.getElementById("Amount").value).toFixed(2);
        },
        error: function (xhr, status, error) {
            console.error("Error loading cost center data:", error);
        }
    });

}
function OpenChequePopup() {

    $.ajax({
        url: "/FinanceCommon/GetChequePopup",
        type: "GET",
        data: {},
        success: function (result) {
            $("#MaintainTypeModalContent").html(result);
            $("#MaintainTypeModal").modal("show");
            $('#ChequeTxDate').datepicker({
                format: 'dd/mm/yyyy',
                autoclose: true,
                todayHighlight: true
            });
            document.getElementById("ChequeTxAmt").value = parseFloat(document.getElementById("Amount").value).toFixed(2);
        },
        error: function (xhr, status, error) {
            console.error("Error loading Cheque data:", error);
        }
    });
}

function SaveVoucherData() {

    var errorMsg = "";
    if (document.getElementById("IsAutoSeries").value != "True") {
        errorMsg += validateField(VoucherBillNo) ? "" : "VoucherBillNo \n";
    }
    errorMsg += validateField(VoucherDate) ? "" : "VoucherDate \n";
    errorMsg += validateField(Narration) ? "" : "Narration \n";

    if (errorMsg === "") {
        try {
            ConfirmationAlert('Save', 'FormCreate');
        } catch (error) {
            console.error('Error in AJAX request:', error);
        }
    }
    else {
        alert(errorMsg);
    }
};
function EditVoucherData() {

    var errorMsg = "";

    errorMsg += validateField(VoucherDate) ? "" : "VoucherDate \n";
    errorMsg += validateField(Narration) ? "" : "Narration \n";

    if (errorMsg === "") {
        try {
            ConfirmationAlert('Update', 'FormEdit');
        } catch (error) {
            console.error('Error in AJAX request:', error);
        }
    }
    else {
        alert(errorMsg);
    }
};
function ConfirmationAlert(Formtype, FormId) {

    showSwalConfirmation(Formtype)
        .then((result) => {
            if (result === true) {
                $("#" + FormId).submit();

            }
        })
        .catch((error) => {
            console.error("Error:", error);
        });

}
function GetLedgerOpeningBalance(ths) {

    var ledgerId = ths;
    var dtVoucherDate = document.getElementById("VoucherDate").value;
    var VoucherId = document.getElementById("VoucherId").value;
    $.ajax({
        url: "/FinanceCommon/BindOpeningBalanceByLedger",
        type: "GET",
        data: { LedgerId: ledgerId, VoucherDate: dtVoucherDate, VoucherId: VoucherId },
        success: function (result) {
            if (result === null || result === undefined) {

                document.getElementById("CurrentBalanceAmount").value = "0.00";
                document.getElementById("IsReverseCharge").value = false;
                currLedgerMaintainType = "";
                if (VoucherId === "1")
                    document.getElementById("CurrentBalanceBalanceType").innerHTML = "Current Balance Amount/ <br> वर्तमान शेष राशि";
            }
            else if (result.Status === "Ok") {

                if (result.Result !== null && result.Result.OpeningBalance !== undefined) {
                    document.getElementById("CurrentBalanceAmount").value = result.Result.OpeningBalance.toFixed(2) + ' ' + result.Result.strCrDrStatus;
                    document.getElementById("IsReverseCharge").value = result.Result.IsReverseCharge;
                    currLedgerMaintainType = result.Result.LedgerMaintainTypeId;
                    if (VoucherId === "1") {
                        document.getElementById("CurrentBalanceBalanceType").innerHTML = result.Result.CurrentBalanceBalanceType;

                        document.getElementById("HfCurrentBalanceAmount").value = result.Result.OpeningBalance.toFixed(2);
                        document.getElementById("HfCurrentBalanceAmountType").value = result.Result.strCrDrStatus;
                    }
                }
            }
            else {

                document.getElementById("CurrentBalanceAmount").value = "";
                document.getElementById("IsReverseCharge").value = false;
                currLedgerMaintainType = "";
                if (VoucherId === "1") {
                    document.getElementById("CurrentBalanceBalanceType").innerHTML = "Current Balance Amount/ <br> वर्तमान शेष राशि";
                    document.getElementById("HfCurrentBalanceAmount").value = "0.00";
                    document.getElementById("HfCurrentBalanceAmountType").value = "";
                    Swal.fire("Warning", "Unable to fetching Current Balance Amount.", "warning");
                }

            }
        },
        error: function (xhr, status, error) {
            document.getElementById("CurrentBalanceAmount").value = "";
            document.getElementById("IsReverseCharge").value = false;
            currLedgerMaintainType = "";
            if (VoucherId === "1")
                document.getElementById("CurrentBalanceBalanceType").innerHTML = "Current Balance Amount/ <br> वर्तमान शेष राशि";
            Swal.fire("Warning", "Unable to fetching Current Balance Amount.", "warning");
        }
    });
}
function OpenVoucherData() {
    /*    var id = 1;*/
    var errormsg = "";
    errormsg += validateField(VoucherDate) ? "" : "Select VoucherDate /n";
    errormsg += validateField(ledgerId) ? "" : "Select ledgerId /n";
    errormsg += validateField(LedgerTxAmount) ? "" : "Select LedgerTxAmount /n";
    if (errormsg === "") {
        var ledgerIdVar = document.getElementById("ledgerId").value;
        var LedgerTxAmtVar = document.getElementById("LedgerTxAmount").value;
        var DrCr = document.getElementById("TransactionStartSide").value;
        var UniqNumber = document.getElementById("VoucherUniqNumber").value;
        var ledgerNameVar = $("#ledgerId").find(":selected").text();
        var datalist = [{
            dtledgerId: ledgerIdVar,
            dtLedgerTxAmt: LedgerTxAmtVar,
            dtDrCr: DrCr,
            dtledgerName: ledgerNameVar,
            dtUniqNumber: UniqNumber,
        }];
        $.ajax({
            url: "/TrnPaymentVoucher/GetVoucherData",
            type: "GET",
            data: { datalist: JSON.stringify([datalist]) },
            success: function (result) {
                $("#tblLoad").html(result);
            },
            error: function (xhr, status, error) {
                console.error("Error loading cost center data:", error);
            }
        });
    }
}

//For maintain ledger data in voucher start
function AddLedgerRecord() {
    var errormsg = "";
    errormsg += validateField(LedgerHeadId) ? "" : "LedgerHeadId /n";
    errormsg += validateField(CrDrType) ? "" : "CrDrType /n";
    errormsg += validateField(Amount) ? "" : "LedgerTxAmount /n";


    var VoucherId = document.getElementById("VoucherId").value;
    
   
    
    if (errormsg === "") {
        if (VoucherId === "1") {
            debugger
            var BalanceBalanceType = document.getElementById("CurrentBalanceBalanceType") ? document.getElementById("CurrentBalanceBalanceType").innerHTML : "Na"
            if (BalanceBalanceType.includes("Budget")) {

            }
            var trnAmount = document.getElementById("Amount").value;
            var trnCrDrType = document.getElementById("CrDrType").value;

            var BalanceAmount = document.getElementById("HfCurrentBalanceAmount").value;
            var BalanceAmountType = document.getElementById("HfCurrentBalanceAmountType").value;
            if (trnCrDrType === "Dr" && BalanceAmountType === "Cr" && parseFloat(trnAmount) > parseFloat(BalanceAmount)) {
                errormsg += "Transaction amount should not be greater than budget balance. \n";
                Swal.fire("Warning", errormsg, "warning");
            }
        }
    }

    if (errormsg === "") {
        let strAmount = document.getElementById("Amount").value;
        let LedgerRowId = document.getElementById("LedgerRowId").value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerId = document.getElementById('LedgerHeadId').value;
        if (parseFloat(strAmount) > 0 && strAmount !== "") {
            if (currLedgerMaintainType !== "") {
                if (parseInt(currLedgerMaintainType) >= 1) {
                    if (parseInt(currLedgerMaintainType) === 2) {
                        //OpenBillWiseModal(RowId);
                        OpenBillByBillPopup();
                    }
                    else if (parseInt(currLedgerMaintainType) === 3) {
                        //  OpenCostCenterModal(RowId);
                        OpenCostCenterPopup();
                    }
                    else if (parseInt(currLedgerMaintainType) === 4) {
                        OpenChequePopup();
                    }
                    else {
                        InsertLedgerData();
                    }
                }
                else {
                    InsertLedgerData();
                }
            }
        }
        else {
            Swal.fire("Warning", "Please enter a valid Amount.", "warning");
            document.getElementById("Amount").focus();

        }
    }
}
function InsertLedgerData() {

    // e.preventDefault();
    var errorMsg = "";
    // errorMsg += validateField(LedgerHeadId) ? "" : "error";
    if (errorMsg === "") {
        // Create FormData object
        var formLedgerData = new FormData();

        let rowId = document.getElementById('LedgerRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let transactionSide = document.getElementById('CrDrType').value;
        let ledgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);
        let ledgerName = $("#LedgerHeadId option:selected").text();
        let ledgerId = document.getElementById('LedgerHeadId').value;
        let ledgerMaintainTypeId = currLedgerMaintainType;
        let isReverseCharge = document.getElementById("IsReverseCharge").value;

        formLedgerData.append("LedgerRowId", rowId);
        formLedgerData.append("OrderBy", rowId);
        formLedgerData.append("VoucherUniqNumber", voucherUniqNumber);
        formLedgerData.append("TransactionSide", transactionSide);
        formLedgerData.append("TransactionAmount", ledgerTxAmt);
        formLedgerData.append("LedgerName", ledgerName);
        formLedgerData.append("LedgerId", ledgerId);
        formLedgerData.append("LedgerMaintainTypeId", ledgerMaintainTypeId);
        formLedgerData.append("IsReverseChargeApplicable", isReverseCharge);

        $.ajax({
            url: "/FinanceCommon/InsertLedgerRecord",
            type: 'POST',
            data: formLedgerData,
            contentType: false,
            processData: false,
            success: function (response) {

                if (response.StatusCode === "Ok") {
                    bindLedgerDataToTable(response.Result);

                    // Enable the select element
                    document.getElementById('CrDrType').disabled = false;

                    // Initialize Select2 on the select element
                    $('#CrDrType').select2();
                    document.getElementById("LedgerRowId").value = parseInt(rowId) + 1;

                    ClearSelection('LedgerHeadId', '0');
                    ClearSelection('CrDrType', response.CrDrType);
                    document.getElementById("Amount").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;

                    document.getElementById("CurrentBalanceAmount").value = "";
                    if (document.getElementById("VoucherId").value === "1")
                        document.getElementById("CurrentBalanceBalanceType").innerHTML = "Current Balance Amount/ <br> वर्तमान शेष राशि";
                }
                else {
                    swal.fire("Warning", "Please try again!", "warning");
                }
            },
            error: function (xhr, status, error) {
                swal.fire("Error", "An error occurred while processing your request.", "error");
            }
        });
    } else {
        swal.fire("Validation Error", "Please correct the errors in the form.", "error");
    }

};
function bindLedgerDataToTable(data) {

    var tbody = '';
    var tfoot = '';
    var tbtnAccept = '';
    var CrSum = 0.00;
    var DrSum = 0.00;

    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {

            var item = data[i];
            tbody += '<tr>';
            tbody += '<td class="CenterAlign">' + (i + 1) + '</td>'; // Sr. No.
            tbody += '<td class="CenterAlign">' + item.TransactionSide + '</td>';
            tbody += '<td>' + item.LedgerName + '</td>';

            if (item.TransactionSide === 'Dr') {
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>'; // Amount
                DrSum += parseFloat(Math.abs(item.TransactionAmount)); // Add to DrSum
                tbody += '<td class="RightAlign"></td>'; // Cr Amount
            } else {
                tbody += '<td class="RightAlign"></td>'; // Dr Amount
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>'; // Amount
                CrSum += parseFloat(Math.abs(item.TransactionAmount)); // Add to CrSum
            }

            if (parseInt(item.LedgerMaintainTypeId) === 2 || parseInt(item.LedgerMaintainTypeId) === 3 || parseInt(item.LedgerMaintainTypeId) === 4) {
                if (parseInt(item.LedgerMaintainTypeId) === 2) {
                    tbody += '<td> <input type="button" id="btnEditBillAdd" value="Bill By Bill" class="badge rounded-pill bg-primary LedgerTxView"  data-ledger-maintain-type-id=' + parseInt(item.LedgerMaintainTypeId) + ' data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + ' data-ledger-id=' + parseInt(item.LedgerId) + '> </td> ';
                }
                else if (parseInt(item.LedgerMaintainTypeId) === 3) {
                    tbody += '<td> <input type="button" value="Cost Center" class="badge rounded-pill bg-secondary LedgerTxView"  data-ledger-maintain-type-id=' + parseInt(item.LedgerMaintainTypeId) + ' data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + ' data-ledger-id=' + parseInt(item.LedgerId) + '> </td> ';
                }
                else {
                    tbody += '<td> <input type="button" value="Cheque" class="badge rounded-pill bg-info LedgerTxView"  data-ledger-maintain-type-id=' + parseInt(item.LedgerMaintainTypeId) + ' data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + ' data-ledger-id=' + parseInt(item.LedgerId) + '> </td> ';

                }
                tbody += '<td class="CenterAlign">' +
                    '<i class="btn btn-outline-danger ri-delete-bin-fill LedgerTxDlt"  data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + '></i>' +
                    '<i class="btn btn-outline-warning ri-edit-line LedgerTxEdt" data-ledger-maintain-type-id=' + parseInt(item.LedgerMaintainTypeId) + ' data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + ' data-ledger-id=' + parseInt(item.LedgerId) + ' data-Transaction-Amt=' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + ' data-Transaction-Side=' + item.TransactionSide + '></i></td>'; // Action
            } else {
                tbody += '<td>  </td> ';
                tbody += '<td class="CenterAlign"><i class="btn btn btn-outline-danger ri-delete-bin-fill LedgerTxDlt"  data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + '></i></td>'; // Action
            }
            tbody += '</tr>';
        }
    } else {
        tbody += '<tr><td colspan="7">No Record Found!</td></tr>'; // Adjusted colspan to 7
    }

    tfoot += '<tr>';
    tfoot += '<td></td>';
    tfoot += '<td></td>';
    tfoot += '<td><strong>Total :</strong></td>';
    tfoot += '<td class="RightAlign">' + DrSum.toFixed(2) + '</td>'; // Display DrSum
    tfoot += '<td class="RightAlign">' + CrSum.toFixed(2) + '</td>'; // Display CrSum
    tfoot += '<td></td>';
    tfoot += '<td></td>';
    tfoot += '</tr>';

    var currentUrl = window.location.href;
    if (currentUrl.includes("/Edit")) {
        btnAccept = '<button type="button" id="btnUpdateVoucherData" class="btn btn-outline-success w-lg btn-border EditVoucherData">Update</button>'
        
    }
    else {

        btnAccept = '<button type="button" id="btnAcceptVoucherData" class="btn btn-outline-success w-lg btn-border SaveVoucherData">Accept</button>'
        
    }


    GetVoucherEditStatus()
    // Insert the constructed tbody into the table
    $('#tblLedgerBody').html(tbody);
    $('#tblLedgerFoot').html(tfoot);
    if (DrSum.toFixed(2) === CrSum.toFixed(2)) {
        $('#spBtnAccept').html(btnAccept);
        document.getElementById("VoucherTxAmt").value = DrSum.toFixed(2);
        document.getElementById("Amount").value = "0.00";
        ClearSelection('CrDrType', 'Cr');

    } else {
        $('#spBtnAccept').html("");
    }
}
function bindLedgerDataToTableVoucherView(data) {


    var tbody = '';
    var tfoot = '';
    var tbtnAccept = '';
    var CrSum = 0.00;
    var DrSum = 0.00;

    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td class="CenterAlign">' + (i + 1) + '</td>'; // Sr. No.
            tbody += '<td class="CenterAlign">' + item.TransactionSide + '</td>';
            tbody += '<td>' + item.LedgerName + '</td>';

            if (item.TransactionSide === 'Dr') {
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>'; // Amount
                DrSum += parseFloat(Math.abs(item.TransactionAmount)); // Add to DrSum
                tbody += '<td class="RightAlign"></td>'; // Cr Amount
            } else {
                tbody += '<td class="RightAlign"></td>'; // Dr Amount
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>'; // Amount
                CrSum += parseFloat(Math.abs(item.TransactionAmount)); // Add to CrSum
            }

            if (parseInt(item.LedgerMaintainTypeId) === 2 || parseInt(item.LedgerMaintainTypeId) === 3 || parseInt(item.LedgerMaintainTypeId) === 4) {
                if (parseInt(item.LedgerMaintainTypeId) === 2) {
                    tbody += '<td> <input type="button" id="btnEditBillAdd" value="Bill By Bill" class="badge rounded-pill bg-primary LedgerTxView"  data-ledger-maintain-type-id=' + parseInt(item.LedgerMaintainTypeId) + ' data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + ' data-ledger-id=' + parseInt(item.LedgerId) + '> </td> ';
                }
                else if (parseInt(item.LedgerMaintainTypeId) === 3) {
                    tbody += '<td> <input type="button" value="Cost Center" class="badge rounded-pill bg-secondary LedgerTxView"  data-ledger-maintain-type-id=' + parseInt(item.LedgerMaintainTypeId) + ' data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + ' data-ledger-id=' + parseInt(item.LedgerId) + '> </td> ';
                }
                else {
                    tbody += '<td> <input type="button" value="Cheque" class="badge rounded-pill bg-info LedgerTxView"  data-ledger-maintain-type-id=' + parseInt(item.LedgerMaintainTypeId) + ' data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + ' data-ledger-id=' + parseInt(item.LedgerId) + '> </td> ';

                }

            } else {
                tbody += '<td>  </td> ';

            }
            tbody += '</tr>';
        }
    } else {
        tbody += '<tr><td colspan="6">No Record Found!</td></tr>'; // Adjusted colspan to 7
    }

    tfoot += '<tr>';
    tfoot += '<td></td>';
    tfoot += '<td></td>';
    tfoot += '<td><strong>Total :</strong></td>';
    tfoot += '<td class="RightAlign">' + DrSum.toFixed(2) + '</td>'; // Display DrSum
    tfoot += '<td class="RightAlign">' + CrSum.toFixed(2) + '</td>'; // Display CrSum
    tfoot += '<td></td>';

    tfoot += '</tr>';





    // Insert the constructed tbody into the table
    $('#tblLedgerBody').html(tbody);
    $('#tblLedgerFoot').html(tfoot);

}
function DeleteLedgerData(LedgerRowId, VoucherUniqId) {
    $.ajax({
        url: "/FinanceCommon/DeleteLedgerRecord",
        type: 'POST',
        data: { RowID: LedgerRowId, VoucherUniqNumber: VoucherUniqId },
        success: function (response) {

            if (response.StatusCode === "Ok") {
                bindLedgerDataToTable(response.Result);

                // Enable the select element
                document.getElementById('CrDrType').disabled = false;

                // Initialize Select2 on the select element
                $('#CrDrType').select2();
                ClearSelection('LedgerHeadId', '0');
                ClearSelection('CrDrType', response.CrDrType);
                document.getElementById("Amount").value = Math.abs(response.RemainingAmount);
                document.getElementById("Narration").value = response.Narration;
            } else {
                swal.fire("Warning", "Please try again!", "warning");
            }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });
}
function GetTempLedgerData(VoucherUniqId) {

    $.ajax({
        url: "/FinanceCommon/GetTempLedgerRecord",
        type: 'POST',
        data: { VoucherUniqNumber: VoucherUniqId },
        success: function (response) {

            if (response.StatusCode === "Ok") {
                var currentUrl = window.location.href;
                if (currentUrl.includes("/VoucherView")) {
                    bindLedgerDataToTableVoucherView(response.Result);
                    $('.PartyLedgerHeadId').attr('disabled', 'disabled');
                    $('.IsPartyDetails').attr('disabled', 'disabled');
                }
                else {
                    bindLedgerDataToTable(response.Result);

                    // Enable the select element
                    document.getElementById('CrDrType').disabled = false;
                }

            } else {
                swal.fire("Warning", "Please try again!", "warning");
            }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });
}
//For maintain ledger data in voucher start

//To Open all three maintain type start
function ViewMaintainTypeModal(maintaintypeId, ledgerRowId, voucherUniqueNumber, ledgerId, TrnSideCrDr) {

    var strvoucherUniqueNumber = document.getElementById('VoucherUniqNumber').value;

    $.ajax({
        url: "/FinanceCommon/ViewMaintainTypeModals",
        type: 'POST',
        data: {
            MaintaintypeId: maintaintypeId,
            LedgerRowId: ledgerRowId,
            VoucherUniqueNumber: strvoucherUniqueNumber,
            LedgerId: ledgerId,
            CrDrType: TrnSideCrDr
        },
        success: function (response) {
            if (parseInt(maintaintypeId) === 2 || parseInt(maintaintypeId) === 3 || parseInt(maintaintypeId) === 4) {
                $('#MaintainTypeModalContent').html(response);
                $('#MaintainTypeModal').modal('show');
            } else {
                swal.fire("Warning", "Please try again!", "warning");
            }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });
}
function OpenPopupForEdit(maintaintypeId, LedgerRowId, VoucherUniqId, LedgerId, LedgerAmt, TrnSide) {
    if (true) {
        document.getElementById("EdtLedgerId").value = LedgerId;
        document.getElementById("EdtLedgerRowId").value = LedgerRowId;
        if (parseInt(maintaintypeId) === 2) {
            OpenEditBillByBillPopup(maintaintypeId, LedgerRowId, VoucherUniqId, LedgerId, LedgerAmt, TrnSide);
        }
        else if (parseInt(maintaintypeId) === 3) {
            OpenEditCostCenterPopup(maintaintypeId, LedgerRowId, VoucherUniqId, LedgerId, LedgerAmt);
        }
        else {

            OpenEditChequePopup(maintaintypeId, LedgerRowId, VoucherUniqId, LedgerId, LedgerAmt);
        }
    }
}
function OpenEditChequePopup(maintaintypeId, LedgerRowId, VoucherUniqId, LedgerId, LedgerAmt) {

    $.ajax({
        url: "/FinanceCommon/GetChequeEditPopup",
        type: "GET",
        data: {},
        success: function (result) {
            $("#MaintainTypeModalContent").html(result);
            GetEditData(maintaintypeId, LedgerRowId, LedgerId, LedgerAmt);
            $("#MaintainTypeModal").modal("show");
            $('#ChequeTxDate').datepicker({
                format: 'dd/mm/yyyy',
                autoclose: true,
                todayHighlight: true
            });

        },
        error: function (xhr, status, error) {
            console.error("Error loading Cheque data:", error);
        }
    });
}
function OpenEditCostCenterPopup(maintaintypeId, LedgerRowId, VoucherUniqId, LedgerId, LedgerAmt) {
    $.ajax({
        url: "/FinanceCommon/OpenCostCenterEditPopup",
        type: "GET",
        data: {},
        success: function (result) {
            $("#MaintainTypeModalContent").html(result);
            GetEditData(maintaintypeId, LedgerRowId, LedgerId, LedgerAmt);
            $("#MaintainTypeModal").modal("show");
            $("#CostCenterCategoryId").select2();
            $("#CostCenterSubCategoryId").select2();

        },
        error: function (xhr, status, error) {
            console.error("Error loading cost center data:", error);
        }
    });

}
function OpenEditBillByBillPopup(maintaintypeId, LedgerRowId, VoucherUniqId, LedgerId, LedgerAmt, LedgerTrnSide) {
    $.ajax({
        url: "/FinanceCommon/OpenBillByBillEditPopup",
        type: "GET",
        data: {},
        success: function (result) {
            $("#MaintainTypeModalContent").html(result);
            GetEditData(maintaintypeId, LedgerRowId, LedgerId, LedgerAmt);
            $("#MaintainTypeModal").modal("show");
            $("#BillByBillRefTypeId").select2();
            ClearSelection("BillCrDr", document.getElementById("CrDrType").value)
            document.getElementById("hdnTrnSide").value = LedgerTrnSide;
            document.getElementById("BillCrDr").value = LedgerTrnSide;
        },
        error: function (xhr, status, error) {
            console.error("Error loading cost center data:", error);
        }
    });
}
//To Open all three maintain type end

//For get data of all three maintain type start 
function GetEditData(dtMaintaintypeId, dtLedgerRowId, dtLedgerId, dtLedgerAmount) {
    var dtVoucherUniqueNumber = document.getElementById('VoucherUniqNumber').value;
    $.ajax({
        url: "/FinanceCommon/ViewMaintainTypeModalsEdit",
        type: 'POST',
        data: { MaintaintypeId: dtMaintaintypeId, LedgerRowId: dtLedgerRowId, VoucherUniqueNumber: dtVoucherUniqueNumber, LedgerId: dtLedgerId },
        success: function (response) {
            if (response.StatusCode === "Ok") {
                if (parseInt(dtMaintaintypeId) === 2) {
                    bindEditBillbyBillDataToTable(response.Result);
                    $('#spBillByBillClose').html('<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>');
                } else if (parseInt(dtMaintaintypeId) === 3) {
                    bindEditCostCenterToTable(response.Result);
                    $("#spCostCenterClose").html('<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>');
                }
                else {
                    bindEditCheqDataToTable(response.Result);
                    $('#spChequeClose').html('<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>');
                }
                document.getElementById('EditLedgerTxAmt').value = dtLedgerAmount;
                document.getElementById('EdtLedgerId').value = dtLedgerId;
                document.getElementById('EdtLedgerRowId').value = dtLedgerRowId;
            }
            else {
                swal.fire("Warning", response.Result, "warning");
            }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });
}
//For get data of all three maintain type end

//For Cost Center Popup start
function AddCostCenter() {
    var errorMsg = "";
    errorMsg += validateField(CostCenterCategoryId) ? "" : "error";
    errorMsg += validateField(CostCenterSubCategoryId) ? "" : "error";
    errorMsg += validateField(CostCenterTxAmt) ? "" : "error";

    if (errorMsg === "") {
        // Create FormData object
        var formCostCenter = new FormData();
        let costCenterTxAmt = parseFloat(document.getElementById('CostCenterTxAmt').value).toFixed(2);
        let costCenterCategoryId = document.getElementById('CostCenterCategoryId').value;
        let costCenterSubCategoryId = document.getElementById('CostCenterSubCategoryId').value;
        let LedgerRowId = document.getElementById('LedgerRowId').value;
        let costCenterTxOrderBy = document.getElementById('CCRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerHeadId = document.getElementById('LedgerHeadId').value;
        let LedgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);

        formCostCenter.append("CostCenterCategoryId", costCenterCategoryId);
        formCostCenter.append("CostCenterSubCategoryId", costCenterSubCategoryId);
        formCostCenter.append("CostCenterTxAmt", costCenterTxAmt);
        formCostCenter.append("LedgerRowId", LedgerRowId);
        formCostCenter.append("VoucherUniqNumber", voucherUniqNumber);
        formCostCenter.append("LedgerId", ledgerHeadId);
        formCostCenter.append("LedgerTxAmt", LedgerTxAmt);
        formCostCenter.append("CostCenterTxOrderBy", costCenterTxOrderBy);

        $.ajax({
            url: "/FinanceCommon/SaveTempTrnCostCenter",
            type: 'POST',
            data: formCostCenter,
            contentType: false,
            processData: false,
            success: function (response) {
                if (response.StatusCode === "Ok") {
                    // swal.fire("Success", "Cost center added successfully!", "success");
                    bindCreateCostCenterToTable(response.Result);
                    document.getElementById("CostCenterTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                    ClearSelection('CostCenterCategoryId', '0');
                    ClearSelection('CostCenterSubCategoryId', '0');

                    document.getElementById("CCRowId").value = parseInt(costCenterTxOrderBy) + 1;

                    if (response.ModalStatus == 'Close') {
                        document.getElementById("CCRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
                        InsertLedgerData();

                    }

                } else if (response.StatusCode === "Exists") {
                    swal.fire("Warning", response.Result, "warning");

                }
                else {
                    swal.fire("Warning", response.Result, "warning");
                }
            },
            error: function (xhr, status, error) {
                swal.fire("Error", "An error occurred while processing your request.", "error");
            }
        });
    }
};
function AddEditCostCenter() {
    var errorMsg = "";
    errorMsg += validateField(CostCenterCategoryId) ? "" : "error";
    errorMsg += validateField(CostCenterSubCategoryId) ? "" : "error";
    errorMsg += validateField(CostCenterTxAmt) ? "" : "error";

    if (errorMsg === "") {
        // Create FormData object
        var formCostCenter = new FormData();
        let costCenterTxAmt = parseFloat(document.getElementById('CostCenterTxAmt').value).toFixed(2);
        let costCenterCategoryId = document.getElementById('CostCenterCategoryId').value;
        let costCenterSubCategoryId = document.getElementById('CostCenterSubCategoryId').value;
        let LedgerRowId = document.getElementById('EdtLedgerRowId').value;
        let costCenterTxOrderBy = document.getElementById('CCRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerHeadId = document.getElementById('EdtLedgerId').value;
        let LedgerTxAmt = parseFloat(document.getElementById('EditLedgerTxAmt').value).toFixed(2);

        formCostCenter.append("CostCenterCategoryId", costCenterCategoryId);
        formCostCenter.append("CostCenterSubCategoryId", costCenterSubCategoryId);
        formCostCenter.append("CostCenterTxAmt", costCenterTxAmt);
        formCostCenter.append("LedgerRowId", LedgerRowId);
        formCostCenter.append("VoucherUniqNumber", voucherUniqNumber);
        formCostCenter.append("LedgerId", ledgerHeadId);
        formCostCenter.append("LedgerTxAmt", LedgerTxAmt);
        formCostCenter.append("CostCenterTxOrderBy", costCenterTxOrderBy);

        $.ajax({
            url: "/FinanceCommon/SaveTempTrnCostCenter",
            type: 'POST',
            data: formCostCenter,
            contentType: false,
            processData: false,
            success: function (response) {
                if (response.StatusCode === "Ok") {
                    // swal.fire("Success", "Cost center added successfully!", "success");
                    bindEditCostCenterToTable(response.Result);
                    document.getElementById("CostCenterTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                    ClearSelection('CostCenterCategoryId', '0');
                    ClearSelection('CostCenterSubCategoryId', '0');

                    document.getElementById("CCRowId").value = parseInt(costCenterTxOrderBy) + 1;

                    if (response.ModalStatus == 'Close') {
                        document.getElementById("CCRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
                    }

                } else if (response.StatusCode === "Exists") {
                    swal.fire("Warning", response.Result, "warning");

                }
                else {
                    swal.fire("Warning", response.Result, "warning");
                }
            },
            error: function (xhr, status, error) {
                swal.fire("Error", "An error occurred while processing your request.", "error");
            }
        });
    }
};
function bindEditCostCenterToTable(data) {
    var tbody = '';
    var closeMdl = '';
    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td class="CenterAlign">' + (i + 1) + '</td>'; // Sr. No.
            tbody += '<td>' + item.CostCenterCategory + '</td>'; // Category
            tbody += '<td>' + item.CostCenterSubCategory + '</td>'; // Sub Category
            tbody += '<td class="RightAlign">' + parseFloat(item.CostCenterTxAmt).toFixed(2) + '</td>'; // Amount
            tbody += '<td class="CenterAlign"><button type="button" class="btn btn-outline-danger CostEditdlt" data-ledger-row-id=' + parseInt(item.TempCostCenterTxId) + '><i class="ri-delete-bin-fill"></i></button></td>';
            tbody += '</tr>';
        }
        closeMdl = '';
    } else {
        tbody += '<tr><td colspan="5">No Record Found!</td></tr>';
        closeMdl = '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"><span aria-hidden="true"></span></button>';
    }
    // Insert the constructed tbody into the table
    $('#tblCostCenterBody').html(tbody);
    $('#spCostCenterClose').html(closeMdl);
}
function bindCreateCostCenterToTable(data) {
    var tbody = '';
    var closeMdl = '';
    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td class="CenterAlign">' + (i + 1) + '</td>'; // Sr. No.
            tbody += '<td>' + item.CostCenterCategory + '</td>'; // Category
            tbody += '<td>' + item.CostCenterSubCategory + '</td>'; // Sub Category
            tbody += '<td class="RightAlign">' + parseFloat(item.CostCenterTxAmt).toFixed(2) + '</td>'; // Amount
            tbody += '<td class="CenterAlign"><button type="button" class="btn btn-outline-danger CostCreatedlt" data-ledger-row-id=' + parseInt(item.TempCostCenterTxId) + '><i class="ri-delete-bin-fill"></i></button></td>';
            tbody += '</tr>';
        }
        closeMdl = '';
    } else {
        tbody += '<tr><td colspan="5">No Record Found!</td></tr>';
        closeMdl = '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"><span aria-hidden="true"></span></button>';
    }
    // Insert the constructed tbody into the table
    $('#tblCostCenterBody').html(tbody);
    $('#spCostCenterClose').html(closeMdl);
}
function DeleteCostCenter(TempCostCenterId) {
    let LedgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);
    var _data = [{ LedgerTxAmt: LedgerTxAmt, TempCostCenterId: TempCostCenterId }];
    if (_data.length === 0) {
        swal.fire("Warning", "Try Again", "warning");
        return;
    }
    $.ajax({
        url: "/FinanceCommon/DeleteTempTrnCostCenter?filters=" + JSON.stringify(_data),
        type: 'POST',
        contentType: false,
        processData: false,
        success: function (response) {
            if (response != null) {
                if (response.StatusCode === "Ok") {
                    bindCreateCostCenterToTable(response.Result);
                    document.getElementById("CostCenterTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                }
                else {
                    swal.fire("Warning", response.Result, "warning");
                }
            } else { swal.fire("Warning", "Try Again", "warning"); }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });
}
function DeleteEditCostCenter(TempCostCenterId) {
    let LedgerTxAmt = parseFloat(document.getElementById('EditLedgerTxAmt').value).toFixed(2);
    var _data = [{ LedgerTxAmt: LedgerTxAmt, TempCostCenterId: TempCostCenterId }];
    if (_data.length === 0) {
        swal.fire("Warning", "Try Again", "warning");
        return;
    }
    $.ajax({
        url: "/FinanceCommon/DeleteTempTrnCostCenter?filters=" + JSON.stringify(_data),
        type: 'POST',
        contentType: false,
        processData: false,
        success: function (response) {
            if (response != null) {
                if (response.StatusCode === "Ok") {

                    bindEditCostCenterToTable(response.Result);
                    if (Math.abs(response.RemainingAmount) > 0) {
                        $('#spCostCenterClose').html('');
                    }
                    else {
                        $('#spCostCenterClose').html('<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>');
                    }
                    document.getElementById("CostCenterTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                }
                else {
                    swal.fire("Warning", response.Result, "warning");
                }
            } else { swal.fire("Warning", "Try Again", "warning"); }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });
}
//For Cost Center Popup End

//For Cheque Popup start
function AddChequeDetail() {
    var errorMsg = "";
    var chkIsCheque = false;
    errorMsg += validateField(ChequeTxAmt) ? "" : "error";
    document.getElementById('ChequeTxDate').removeAttribute('required');
    document.getElementById('BeneficiaryName').removeAttribute('required');
    if ($("#chkIsCheque").prop('checked') == true) {
        chkIsCheque = true
        document.getElementById('ChequeTxDate').setAttribute('required', 'true');
        document.getElementById('BeneficiaryName').setAttribute('required', 'true');
        errorMsg += validateField(BeneficiaryName) ? "" : "error";
        errorMsg += validateField(ChequeTxDate) ? "" : "error";

    }
    var chkIsAccountPay = false;
    if ($("#chkIsAccountPay").prop('checked') == true) {
        chkIsAccountPay = true
    }
    if (errorMsg === "") {
        // Create FormData object
        var formCheque = new FormData();

        let IsAccountPay = chkIsAccountPay;
        let IsCheque = chkIsCheque;
        let BeneficiaryName = document.getElementById('BeneficiaryName').value;
        let ChequeTxNo = document.getElementById('ChequeTxNo').value;
        let ChequeTxDate = document.getElementById('ChequeTxDate').value;
        let ChequeTxAmt = parseFloat(document.getElementById('ChequeTxAmt').value).toFixed(2);
        let LedgerRowId = document.getElementById('LedgerRowId').value;
        let ChequeTxOrderBy = document.getElementById('CQRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerHeadId = document.getElementById('LedgerHeadId').value;
        let LedgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);;


        formCheque.append("IsCheque", IsCheque);
        formCheque.append("IsAccountPay", IsAccountPay);
        formCheque.append("BeneficiaryName", BeneficiaryName);
        formCheque.append("ChequeTxNo", ChequeTxNo);
        formCheque.append("ChequeTxDate", ChequeTxDate);
        formCheque.append("ChequeTxAmt", ChequeTxAmt);
        formCheque.append("LedgerRowId", LedgerRowId);
        formCheque.append("ChequeTxOrderBy", ChequeTxOrderBy);
        formCheque.append("VoucherUniqNumber", voucherUniqNumber);
        formCheque.append("LedgerId", ledgerHeadId);
        formCheque.append("LedgerTxAmt", LedgerTxAmt);

        $.ajax({
            url: "/FinanceCommon/SaveTempTrnCheque",
            type: 'POST',
            data: formCheque,
            contentType: false,
            processData: false,
            success: function (response) {
                if (response.StatusCode === "Ok") {
                    bindCreateCheqDataToTable(response.Result);

                    document.getElementById("ChequeTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                    document.getElementById("CQRowId").value = parseInt(ChequeTxOrderBy) + 1;
                    document.getElementById("BeneficiaryName").value = '';
                    document.getElementById("ChequeTxNo").value = '';
                    document.getElementById("ChequeTxDate").value = '';
                    if (response.ModalStatus == 'Close') {
                        document.getElementById("CQRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
                        InsertLedgerData();

                    }

                } else if (response.StatusCode === "Exists") {
                    swal.fire("Warning", response.Result, "warning");

                }
                else {
                    swal.fire("Warning", response.Result, "warning");
                }
            },
            error: function (xhr, status, error) {
                swal.fire("Error", "An error occurred while processing your request.", "error");
            }
        });
    } else {
        swal.fire("Validation Error", "Please correct the errors in the form.", "error");
    }

};
function AddEditChequeDetail() {
    var errorMsg = "";
    errorMsg += validateField(ChequeTxAmt) ? "" : "error";
    var EdtchkIsCheque = false;
    document.getElementById('ChequeTxDate').removeAttribute('required');
    document.getElementById('BeneficiaryName').removeAttribute('required');
    if ($("#EdtchkIsCheque").prop('checked') == true) {
        EdtchkIsCheque = true
        document.getElementById('ChequeTxDate').setAttribute('required', 'true');
        document.getElementById('BeneficiaryName').setAttribute('required', 'true');
        errorMsg += validateField(BeneficiaryName) ? "" : "error";
        errorMsg += validateField(ChequeTxDate) ? "" : "error";

    }
    let IsCheque = EdtchkIsCheque;

    var chkIsAccountPay = false;
    if ($("#chkIsAccountPay").prop('checked') == true) {
        chkIsAccountPay = true
    }
    if (errorMsg === "") {
        // Create FormData object
        var formCheque = new FormData();


        let IsAccountPay = chkIsAccountPay;

        let BeneficiaryName = document.getElementById('BeneficiaryName').value;
        let ChequeTxNo = document.getElementById('ChequeTxNo').value;
        let ChequeTxDate = document.getElementById('ChequeTxDate').value;
        let ChequeTxAmt = parseFloat(document.getElementById('ChequeTxAmt').value).toFixed(2);
        let LedgerRowId = document.getElementById('EdtLedgerRowId').value;
        let ChequeTxOrderBy = document.getElementById('CQRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerHeadId = document.getElementById('EdtLedgerId').value;
        let LedgerTxAmt = parseFloat(document.getElementById('EditLedgerTxAmt').value).toFixed(2);

        formCheque.append("IsCheque", IsCheque);
        formCheque.append("IsAccountPay", IsAccountPay);
        formCheque.append("BeneficiaryName", BeneficiaryName);
        formCheque.append("ChequeTxNo", ChequeTxNo);
        formCheque.append("ChequeTxDate", ChequeTxDate);
        formCheque.append("ChequeTxAmt", ChequeTxAmt);
        formCheque.append("LedgerRowId", LedgerRowId);
        formCheque.append("ChequeTxOrderBy", ChequeTxOrderBy);
        formCheque.append("VoucherUniqNumber", voucherUniqNumber);
        formCheque.append("LedgerId", ledgerHeadId);
        formCheque.append("LedgerTxAmt", LedgerTxAmt);

        $.ajax({
            url: "/FinanceCommon/SaveTempTrnCheque",
            type: 'POST',
            data: formCheque,
            contentType: false,
            processData: false,
            success: function (response) {

                if (response.StatusCode === "Ok") {

                    bindEditCheqDataToTable(response.Result);

                    document.getElementById("ChequeTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                    document.getElementById("CQRowId").value = parseInt(ChequeTxOrderBy) + 1;
                    document.getElementById("BeneficiaryName").value = '';
                    document.getElementById("ChequeTxNo").value = '';
                    document.getElementById("ChequeTxDate").value = '';
                    if (response.ModalStatus == 'Close') {
                        document.getElementById("CQRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');

                    }

                } else if (response.StatusCode === "Exists") {
                    swal.fire("Warning", response.Result, "warning");

                }
                else {
                    swal.fire("Warning", response.Result, "warning");
                }
            },
            error: function (xhr, status, error) {
                swal.fire("Error", "An error occurred while processing your request.", "error");
            }
        });
    } else {
        swal.fire("Validation Error", "Please fill in all the highlighted fields.", "error");
    }

};
function bindEditCheqDataToTable(data) {
    var tbody = '';
    var closeMdl = '';

    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td class="CenterAlign">' + (i + 1) + '</td>'; // Sr. No.            
            if (item.IsCheque == true)
                tbody += '<td class="CenterAlign">Yes</td>';
            else
                tbody += '<td class="CenterAlign">No</td>';
            if (item.IsAccountPay == true)
                tbody += '<td class="CenterAlign">Yes</td>';
            else
                tbody += '<td class="CenterAlign">No</td>';

            if (item.BeneficiaryName === null)
                tbody += '<td></td>';
            else
                tbody += '<td>' + item.BeneficiaryName + '</td>';
            if (item.ChequeTxNo === null)
                tbody += '<td></td>';
            else
                tbody += '<td>' + item.ChequeTxNo + '</td>';
            if (item.ChequeTxDate === null)
                tbody += '<td></td>';
            else
                tbody += '<td class="CenterAlign">' + item.ChequeTxDate + '</td>';
            tbody += '<td class="RightAlign">' + parseFloat(item.ChequeTxAmt).toFixed(2) + '</td>'; // Amount
            tbody += '<td class="CenterAlign"><button type="button" class="btn btn-outline-danger DeleteEditCheque" data-ledger-TempCheque-Tx-Id=' + item.TempChequeTxId + ' data-ledger-id=' + parseInt(item.LedgerId) + ' data-ledger-row-id=' + parseInt(item.LedgerRowId) + '><i class="ri-delete-bin-fill"></i></button></td>';

            tbody += '</tr>';
        }
        closeMdl = '';

    } else {
        tbody += '<tr><td colspan="8">No Record Found!</td></tr>';
        closeMdl = '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>';

    }

    // Insert the constructed tbody into the table
    $('#tblChequeBody').html(tbody);
    $('#spChequeClose').html(closeMdl);
}
function bindCreateCheqDataToTable(data) {

    var tbody = '';
    var closeMdl = '';

    if (data.length > 0) {

        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td class="CenterAlign">' + (i + 1) + '</td>'; // Sr. No.

            if (item.IsCheque == true)
                tbody += '<td class="CenterAlign">Yes</td>';
            else
                tbody += '<td class="CenterAlign">No</td>';

            if (item.IsAccountPay == true)
                tbody += '<td class="CenterAlign">Yes</td>';
            else
                tbody += '<td class="CenterAlign">No</td>';
            if (item.BeneficiaryName === null)
                tbody += '<td></td>';
            else
                tbody += '<td>' + item.BeneficiaryName + '</td>';
            if (item.ChequeTxNo === null)
                tbody += '<td></td>';
            else
                tbody += '<td>' + item.ChequeTxNo + '</td>';
            if (item.ChequeTxDate === null)
                tbody += '<td></td>';
            else
                tbody += '<td class="CenterAlign">' + item.ChequeTxDate + '</td>';
            tbody += '<td class="RightAlign">' + parseFloat(item.ChequeTxAmt).toFixed(2) + '</td>'; // Amount
            tbody += '<td class="CenterAlign"><button type="button" class="btn btn-outline-danger DeleteCreateCheque" data-ledger-TempCheque-Tx-Id=' + item.TempChequeTxId + ' data-ledger-id=' + parseInt(item.LedgerId) + ' data-ledger-row-id=' + parseInt(item.LedgerRowId) + '><i class="ri-delete-bin-fill"></i></button></td>';
            tbody += '</tr>';
        }
        closeMdl = '';

    } else {
        tbody += '<tr><td colspan="8">No Record Found!</td></tr>';
        closeMdl = '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"><span aria-hidden="true"></span></button>';

    }

    // Insert the constructed tbody into the table
    $('#tblChequeBody').html(tbody);
    $('#spChequeClose').html(closeMdl);
}
function DeleteCreateCheque(ChequeId, ledgerId, LedgerRowId) {
    let LedgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);
    document.getElementById('EdtLedgerId').value = ledgerId;
    document.getElementById('EdtLedgerRowId').value = LedgerRowId;
    var rt = [{
        dtChequeId: ChequeId,
        dtLedgerTxAmt: LedgerTxAmt
    }]
    $.ajax({
        url: "/FinanceCommon/DeleteTempTrnCheque?filters=" + JSON.stringify(rt),
        type: 'POST',
        contentType: false,
        processData: false,
        success: function (response) {
            if (response.StatusCode === "Ok") {
                bindCreateCheqDataToTable(response.Result);
                document.getElementById("ChequeTxAmt").value = Math.abs(response.RemainingAmount);
                document.getElementById("Narration").value = response.Narration;
                if (Math.abs(response.RemainingAmount) > 0) {
                    $('#spChequeClose').html('');
                }
                else {
                    $('#spChequeClose').html('<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>');
                }

                if (response.ModalStatus == 'Close') {
                    $('#MaintainTypeModal').modal('hide');
                }

            } else if (response.StatusCode === "Exists") {
                swal.fire("Warning", response.Result, "warning");

            }
            else {
                swal.fire("Warning", response.Result, "warning");
            }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });

}
function DeleteEditCheque(ChequeId, ledgerId, LedgerRowId) {
    let LedgerTxAmt = parseFloat(document.getElementById('EditLedgerTxAmt').value).toFixed(2);
    document.getElementById('EdtLedgerId').value = ledgerId;
    document.getElementById('EdtLedgerRowId').value = LedgerRowId;
    var rt = [{
        dtChequeId: ChequeId,
        dtLedgerTxAmt: LedgerTxAmt
    }]
    $.ajax({
        url: "/FinanceCommon/DeleteTempTrnCheque?filters=" + JSON.stringify(rt),
        type: 'POST',
        contentType: false,
        processData: false,
        success: function (response) {
            if (response.StatusCode === "Ok") {
                bindEditCheqDataToTable(response.Result);
                document.getElementById("ChequeTxAmt").value = Math.abs(response.RemainingAmount);
                document.getElementById("Narration").value = response.Narration;
                if (Math.abs(response.RemainingAmount) > 0) {
                    $('#spChequeClose').html('');
                }
                else {
                    $('#spChequeClose').html('<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>');
                }

                if (response.ModalStatus == 'Close') {
                    $('#MaintainTypeModal').modal('hide');
                }

            } else if (response.StatusCode === "Exists") {
                swal.fire("Warning", response.Result, "warning");

            }
            else {
                swal.fire("Warning", response.Result, "warning");
            }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });

}
//For Cheque Popup End

//For Bill By Bill Popup start
function AddBillByBill() {
    var errorMsg = "";
    if ($("#BillByBillRefTypeId").val() == "1") {
        errorMsg += validateField(BillByBillName) ? "" : "error";
    } else if ($("#BillByBillRefTypeId").val() == "2") {
        errorMsg += validateField(BillByBillRefNo) ? "" : "error";
    }
    errorMsg += validateField(BillByBillTxAmt) ? "" : "error";

    if (errorMsg === "") {
        // Get Data form form Fields
        let billByBillRefTypeId = document.getElementById('BillByBillRefTypeId').value;
        let billByBillRefNo = '';
        if ($("#BillByBillRefTypeId").val() == "1") {
            billByBillRefNo = document.getElementById('BillByBillName').value;
        } else if ($("#BillByBillRefTypeId").val() == "2") {
            billByBillRefNo = document.getElementById('BillByBillRefNo').value;
        }
        let billCrDr = document.getElementById('BillCrDr').value;
        let billByBillTxAmt = document.getElementById('BillByBillTxAmt').value;
        let LedgerRowId = document.getElementById('LedgerRowId').value;
        let billByBillOrderBy = document.getElementById('BillbyBillRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerHeadId = document.getElementById('LedgerHeadId').value;
        let ledgerCrDrType = document.getElementById('CrDrType').value;
        let LedgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);

        // Create FormData object
        var formBillByBill = new FormData();
        formBillByBill.append("BillByBillRefTypeId", billByBillRefTypeId);
        formBillByBill.append("BillByBillRefNo", billByBillRefNo);
        formBillByBill.append("BillCrDr", billCrDr);
        formBillByBill.append("BillByBillTxAmt", billByBillTxAmt);
        formBillByBill.append("BillByBillOrderBy", billByBillOrderBy);
        formBillByBill.append("LedgerRowId", LedgerRowId);
        formBillByBill.append("VoucherUniqNumber", voucherUniqNumber);
        formBillByBill.append("LedgerId", ledgerHeadId);
        formBillByBill.append("LedgerTxAmt", LedgerTxAmt);
        formBillByBill.append("LedgerCrDrType", ledgerCrDrType);

        // Save Bill By Bill
        $.ajax({
            url: "/FinanceCommon/SaveTempTrnBillByBill",
            type: 'POST',
            data: formBillByBill,
            contentType: false,
            processData: false,
            success: function (response) {

                if (response.StatusCode === "Ok") {

                    bindBillbyBillDataToTable(response.Result);
                    // Empty All Fields
                    ClearSelection('BillByBillRefTypeId', '1');
                    ClearSelection('BillByBillRefNo', '0');
                    document.getElementById("dvBillByBillName").style.display = "block";
                    document.getElementById("dvBillByBillRefNo").style.display = "none";
                    document.getElementById('BillByBillName').value = "";

                    ClearSelection('BillCrDr', response.CrDrType);
                    document.getElementById("BillByBillTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                    document.getElementById("BillbyBillRowId").value = parseInt(billByBillOrderBy) + 1;

                    if (response.ModalStatus == 'Close') {
                        document.getElementById("BillbyBillRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
                        InsertLedgerData();
                    }

                } else if (response.StatusCode === "Exists") {
                    swal.fire("Warning", response.Result, "warning");

                }
                else {
                    swal.fire("Warning", response.Result, "warning");
                }
            },
            error: function (xhr, status, error) {
                swal.fire("Error", "An error occurred while processing your request.", "error");
            }
        });
    }
    // else {
    // 	swal.fire("Validation Error", "Please correct the errors in the form.", "error");
    // }
};
function AddEditBillByBill() {
    var errorMsg = "";
    if ($("#BillByBillRefTypeId").val() == "1") {
        errorMsg += validateField(BillByBillName) ? "" : "error";
    } else if ($("#BillByBillRefTypeId").val() == "2") {
        errorMsg += validateField(BillByBillRefNo) ? "" : "error";
    }
    errorMsg += validateField(BillByBillTxAmt) ? "" : "error";

    if (errorMsg === "") {
        // Get Data form form Fields
        let billByBillRefTypeId = document.getElementById('BillByBillRefTypeId').value;
        let billByBillRefNo = '';
        if ($("#BillByBillRefTypeId").val() == "1") {
            billByBillRefNo = document.getElementById('BillByBillName').value;
        } else if ($("#BillByBillRefTypeId").val() == "2") {
            billByBillRefNo = document.getElementById('BillByBillRefNo').value;
        }
        let billCrDr = document.getElementById('BillCrDr').value;
        let billByBillTxAmt = document.getElementById('BillByBillTxAmt').value;
        let LedgerRowId = document.getElementById('EdtLedgerRowId').value;
        let billByBillOrderBy = document.getElementById('BillbyBillRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerHeadId = document.getElementById('EdtLedgerId').value;
        let ledgerCrDrType = document.getElementById('hdnTrnSide').value;
        let LedgerTxAmt = parseFloat(document.getElementById('EditLedgerTxAmt').value).toFixed(2);

        // Create FormData object
        var formBillByBill = new FormData();
        formBillByBill.append("BillByBillRefTypeId", billByBillRefTypeId);
        formBillByBill.append("BillByBillRefNo", billByBillRefNo);
        formBillByBill.append("BillCrDr", billCrDr);
        formBillByBill.append("BillByBillTxAmt", billByBillTxAmt);
        formBillByBill.append("BillByBillOrderBy", billByBillOrderBy);
        formBillByBill.append("LedgerRowId", LedgerRowId);
        formBillByBill.append("VoucherUniqNumber", voucherUniqNumber);
        formBillByBill.append("LedgerId", ledgerHeadId);
        formBillByBill.append("LedgerTxAmt", LedgerTxAmt);
        formBillByBill.append("LedgerCrDrType", ledgerCrDrType);

        // Save Bill By Bill
        $.ajax({
            url: "/FinanceCommon/SaveTempTrnBillByBill",
            type: 'POST',
            data: formBillByBill,
            contentType: false,
            processData: false,
            success: function (response) {
                if (response.StatusCode === "Ok") {
                    bindEditBillbyBillDataToTable(response.Result);
                    // Empty All Fields
                    ClearSelection('BillByBillRefTypeId', '1');
                    ClearSelection('BillByBillRefNo', '0');
                    document.getElementById("dvBillByBillName").style.display = "block";
                    document.getElementById("dvBillByBillRefNo").style.display = "none";
                    document.getElementById('BillByBillName').value = "";

                    ClearSelection('BillCrDr', response.CrDrType);
                    document.getElementById("BillByBillTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                    document.getElementById("BillbyBillRowId").value = parseInt(billByBillOrderBy) + 1;

                    if (response.ModalStatus == 'Close') {
                        document.getElementById("BillbyBillRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
                    }

                } else if (response.StatusCode === "Exists") {
                    swal.fire("Warning", response.Result, "warning");

                }
                else {
                    swal.fire("Warning", response.Result, "warning");
                }
            },
            error: function (xhr, status, error) {
                swal.fire("Error", "An error occurred while processing your request.", "error");
            }
        });
    }
};
function bindEditBillbyBillDataToTable(data) {
    var tbody = '';
    var closeMdl = '';
    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td class="CenterAlign">' + (i + 1) + '</td>'; // Sr. No.
            tbody += '<td>' + item.BillByBillRefType + '</td>'; // Bill Reference Type
            tbody += '<td>' + item.BillByBillRefNo + '</td>'; // Name
            tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.BillByBillTxAmt)).toFixed(2) + '</td>'; // Amount
            tbody += '<td class="CenterAlign">' + item.BillCrDr + '</td>'; // Cr./Dr. Type/
            tbody += '<td class="CenterAlign"><button type="button" class="btn btn-outline-danger DeleteEditBillByBill" data-ledger-TempBill-Tx-Id=' + item.TempBillByBillId + ' data-ledger-id=' + parseInt(item.LedgerId) + '  data-row-id=' + parseInt(item.LedgerRowId) + '><i class="ri-delete-bin-fill"></i></button></td>';
            tbody += '</tr>';
        }
        closeMdl = '';
    } else {
        tbody = '<tr><td colspan="6">No Record Found!</td></tr>';
        closeMdl = '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"><span aria-hidden="true"></span></button>';

    }
    // Insert the constructed tbody into the table
    $('#tblBillByBillBody').html(tbody);
    $('#spBillByBillClose').html(closeMdl);
}
function bindBillbyBillDataToTable(data) {
    var tbody = '';
    var closeMdl = '';
    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td class="CenterAlign">' + (i + 1) + '</td>'; // Sr. No.
            tbody += '<td>' + item.BillByBillRefType + '</td>'; // Bill Reference Type
            tbody += '<td>' + item.BillByBillRefNo + '</td>'; // Name
            tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.BillByBillTxAmt)).toFixed(2) + '</td>'; // Amount
            tbody += '<td class="CenterAlign">' + item.BillCrDr + '</td>'; // Cr./Dr. Type/
            tbody += '<td class="CenterAlign"><button type="button" class="btn btn-outline-danger DeleteCreateBillByBill"  data-ledger-TempBill-Tx-Id=' + item.TempBillByBillId + '><i class="ri-delete-bin-fill"></i></button></td>';
            tbody += '</tr>';
        }
        closeMdl = '';
    } else {
        tbody = '<tr><td colspan="6">No Record Found!</td></tr>';
        closeMdl = '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"><span aria-hidden="true"></span></button>';

    }
    // Insert the constructed tbody into the table
    $('#tblBillByBillBody').html(tbody);
    $('#spBillByBillClose').html(closeMdl);
}
function DeleteCreateBillByBill(BilByBillid) {
    let ledgerCrDrType = document.getElementById('CrDrType').value;
    let LedgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);
    var rt = [{
        BilByBillid: BilByBillid,
        ledgerCrDrType: ledgerCrDrType,
        LedgerTxAmt: LedgerTxAmt
    }]
    if (rt.length === 0) {
        swal.fire("Warning", "Try Again", "warning");
        return;
    }
    $.ajax({
        url: "/FinanceCommon/DeleteTempTrnBillByBill?filters=" + JSON.stringify(rt),
        type: 'POST',
        contentType: false,
        processData: false,
        success: function (response) {
            if (response != null) {
                if (response.StatusCode === "Ok") {
                    bindBillbyBillDataToTable(response.Result);
                    document.getElementById("BillByBillTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                    if (Math.abs(response.RemainingAmount) > 0) {
                        $('#spBillByBillClose').html('');
                    }
                    else {
                        $('#spBillByBillClose').html('<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>');
                    }

                } else {
                    swal.fire("Warning", response.Result, "warning");
                }
            }
            else { swal.fire("Warning", "Try Again", "warning"); }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });

}
function DeleteEditBillByBill(TempBillByBillId, ledgerId, LedgerRowId) {
    let LedgerTxAmt = parseFloat(document.getElementById('EditLedgerTxAmt').value).toFixed(2);
    let ledgerCrDrType = document.getElementById('hdnTrnSide').value;
    document.getElementById('EdtLedgerId').value = ledgerId;
    document.getElementById('EdtLedgerRowId').value = LedgerRowId;
    var rt = [{
        BilByBillid: TempBillByBillId,
        ledgerCrDrType: ledgerCrDrType,
        LedgerTxAmt: LedgerTxAmt
    }]
    if (rt.length === 0) {
        swal.fire("Warning", "Try Again", "warning");
        return;
    }
    $.ajax({
        url: "/FinanceCommon/DeleteTempTrnBillByBillForEdit?filters=" + JSON.stringify(rt),
        type: 'POST',
        contentType: false,
        processData: false,
        success: function (response) {
            if (response != null) {
                if (response.StatusCode === "Ok") {
                    bindEditBillbyBillDataToTable(response.Result);
                    document.getElementById("BillByBillTxAmt").value = Math.abs(response.RemainingAmount);
                    document.getElementById("Narration").value = response.Narration;
                    if (Math.abs(response.RemainingAmount) > 0) {
                        $('#spBillByBillClose').html('');
                    }
                    else {
                        $('#spBillByBillClose').html('<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>');
                    }
                    ClearSelection('BillCrDr', response.Trntype);
                } else {
                    swal.fire("Warning", response.Result, "warning");
                }
            }
            else { swal.fire("Warning", "Try Again", "warning"); }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    })
}
//For Bill By Bill Popup End
function fnvalidateAmtfield(ths) {
    const reg = /^[0-9]+(\.[0-9]+)?$/;
    let j = "";
    var val = ths.value;
    j = ths.id;
    if (!reg.test(val)) {
        $('#' + j).val(0);
    }

}
function GetPartyDetails(ths) {

    var ledgerId = ths;

    $.ajax({
        url: "/FinanceCommon/BindPartyLedgerDetail",
        type: "GET",
        data: { LedgerId: ledgerId },
        success: function (result) {
            if (result.Status === "Ok") {
                document.getElementById("PartyAddress").value = result.Result.MalingAddress;
                document.getElementById("State").value = result.Result.StateName;
                document.getElementById("RegistrationType").value = result.Result.RegistrationType;
                document.getElementById("GSTNo").value = result.Result.GSTNumber;
            }
            else {
                document.getElementById("PartyAddress").value = "";
                document.getElementById("State").value = "";
                document.getElementById("RegistrationType").value = "";
                document.getElementById("GSTNo").value = "";

                Swal.fire("Warning", "Unable to fetching  Party Details.", "warning");

            }
        },
        error: function (xhr, status, error) {
            document.getElementById("PartyAddress").value = "";
            document.getElementById("State").value = "";
            document.getElementById("RegistrationType").value = "";
            document.getElementById("GSTNo").value = "";

            Swal.fire("Warning", "Unable to fetching Party Details", "warning");
        }
    });
}

// For Voucher edit right start
function GetVoucherEditStatus() {
    
    var _VoucherId = document.getElementById("VoucherId") ? document.getElementById("VoucherId").value : 0;
    var _VoucherDate = document.getElementById("VoucherDate") ? document.getElementById("VoucherDate").value : 0;
   
    $.ajax({
        url: "/FinanceCommon/BindValidVoucherStatus",
        type: "GET",
        data: { VoucherId: _VoucherId, VoucherDate: _VoucherDate },
        success: function (data) {           
         
            $('.btnAdd').show();
            $('.EditVoucherData').show();
            $('.SaveVoucherData').show();
            if (data.Result == "No") {
                $(".EditVoucherData").hide();
                $('.btnAdd').hide();
                $('.SaveVoucherData').hide();
                swal.fire("Warning", "Voucher cannot be edited as the allowed edit days have passed.", "warning");    
               
            }
            
        },
        error: function (xhr, status, error) {
            console.error("Error loading cost center data:", error);
        }
    });
}
// For Voucher edit right End