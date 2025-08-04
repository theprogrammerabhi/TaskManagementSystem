$(document).on('click', '.GSTAdd', function () {
    addGstLedgerRecord();
});
$(document).on('click', '#btnAcceptPurchaseVoucher', function () {
    
    var errormsg = "";
    errormsg += validateField(SupplierInvoiceDate) ? "" : "Select Supplier Invoice Date /n";
    errormsg += validateField(VoucherDate) ? "" : "Select Voucher Date /n";
    errormsg += validateField(PartyLedgerId) ? "" : "Select Party Ledger /n";
    errormsg += validateField(Narration) ? "" : "Enter Narration /n";
    if (errormsg === "") {
        var tblAddTotal = document.getElementById("trnFinGstLedgerTotal").value
        if (parseFloat(tblAddTotal) > 0 && tblAddTotal !== "") {
            if (currLedgerMaintainType !== "") {
                if (parseInt(currLedgerMaintainType) >= 1) {
                    if (parseInt(currLedgerMaintainType) === 2) {
                        OpenBillByBillPopup();
                    }
                    else if (parseInt(currLedgerMaintainType) === 3) {
                        OpenCostCenterPopup();
                    }
                    else if (parseInt(currLedgerMaintainType) === 4) {
                        OpenChequePopup();
                    }
                    else {
                        $('#fldParty input, #fldParty textarea').removeAttr('readonly');
                        $('#fldParty select').removeAttr('disabled');
                        $('#PartyLedgerId').removeAttr('disabled');
                        $('#SupplierState').removeAttr('disabled');

                        $("#FormCreate").submit();
                    }
                }
                else {
                    $('#fldParty input, #fldParty textarea').removeAttr('readonly');
                    $('#fldParty select').removeAttr('disabled');
                    $('#PartyLedgerId').removeAttr('disabled');
                    $('#SupplierState').removeAttr('disabled');
                    $("#FormCreate").submit();
                }
            }
        }
    }
});

$(document).on('click', '#btnViewBill', function () {

    var errormsg = "";
    errormsg += validateField(SupplierInvoiceDate) ? "" : "Select Supplier Invoice Date /n";
    errormsg += validateField(VoucherDate) ? "" : "Select Voucher Date /n";
    //   errormsg += validateField(PartyLedgerId) ? "" : "Select Party Ledger /n";
    errormsg += validateField(Narration) ? "" : "Enter Narration /n";
    if (errormsg === "") {
        var tblAddTotal = document.getElementById("trnFinGstLedgerTotal").value;
        var PartyLedgerId = document.getElementById("PartyLedgerId").value;
        var VoucherUniqId = document.getElementById("VoucherUniqNumber").value;
        if (parseFloat(tblAddTotal) > 0 && tblAddTotal !== "") {

            if (currLedgerMaintainType !== "") {
                if (parseInt(currLedgerMaintainType) >= 1) {
                    if (parseInt(currLedgerMaintainType) === 2) {
                        ViewMaintainTypeModal(currLedgerMaintainType, 1, VoucherUniqId, PartyLedgerId, "Cr")
                    }
                    else if (parseInt(currLedgerMaintainType) === 3) {
                        ViewMaintainTypeModal(currLedgerMaintainType, 1, VoucherUniqId, PartyLedgerId, "Cr")
                    }

                }

            }
        }
    }
});

$(document).on('click', '#btnUpdatePurchaseVoucher', function () {

    var errormsg = "";
    errormsg += validateField(SupplierInvoiceDate) ? "" : "Select Supplier Invoice Date /n";
    errormsg += validateField(VoucherDate) ? "" : "Select Voucher Date /n";
    //   errormsg += validateField(PartyLedgerId) ? "" : "Select Party Ledger /n";
    errormsg += validateField(Narration) ? "" : "Enter Narration /n";
    if (errormsg === "") {
        var tblAddTotal = document.getElementById("trnFinGstLedgerTotal").value;
        var PartyLedgerId = document.getElementById("PartyLedgerId").value;
        var VoucherUniqId = document.getElementById("VoucherUniqNumber").value;
        if (parseFloat(tblAddTotal) > 0 && tblAddTotal !== "") {

            if (currLedgerMaintainType !== "") {
                if (parseInt(currLedgerMaintainType) >= 1) {
                    if (parseInt(currLedgerMaintainType) === 2) {
                        OpenPopupForEdit(currLedgerMaintainType, 1, VoucherUniqId, PartyLedgerId, tblAddTotal, "Cr");
                    }
                    else if (parseInt(currLedgerMaintainType) === 3) {
                        OpenPopupForEdit(currLedgerMaintainType, 1, VoucherUniqId, PartyLedgerId, tblAddTotal, "Cr");
                    }
                    else {
                        $('#fldParty input, #fldParty textarea').removeAttr('readonly');
                        $('#fldParty select').removeAttr('disabled');
                        $('#PartyLedgerId').removeAttr('disabled');
                        $('#SupplierState').removeAttr('disabled');
                        $("#FormEdit").submit();
                    }
                }
                else {
                    $('#fldParty input, #fldParty textarea').removeAttr('readonly');
                    $('#fldParty select').removeAttr('disabled');
                    $('#PartyLedgerId').removeAttr('disabled');
                    $('#SupplierState').removeAttr('disabled');
                    $("#FormEdit").submit();
                }
            }
        }
    }
});
$(document).on('click', '#btnAcceptBillSubmit', function () {
    $('#fldParty input, #fldParty textarea').removeAttr('readonly');
    $('#fldParty select').removeAttr('disabled');
    $('#PartyLedgerId').removeAttr('disabled');
    $('#SupplierState').removeAttr('disabled');
    $("#FormEdit").submit();
});
$(document).on('click', '.btnEditBillAdd', function () {
    AddEditBillByBill();
});
$(document).on('click', '.dltGSTLedger', function () {
    var ledgerRowId = $(this).data('ledger-row-id');
    var voucherUniqNumber = $(this).data('voucher-uniq-number');
    DeleteGSTLedgerData(ledgerRowId, voucherUniqNumber)
});
$(document).on('click', '.CostCreatedlt', function () {
    var ledgerRowId = $(this).data('ledger-row-id');
    DeleteCostCenter(ledgerRowId)
});
$(document).on('click', '.CostEditdlt', function () {

    var ledgerRowId = $(this).data('ledger-row-id');
    DeleteEditCostCenter(ledgerRowId)
});
function fnvalidateGstAmtfield(ths) {
    
    const reg = /^-?[0-9]+(\.[0-9]{0,2})?$/; // Regex for numbers with up to 2 decimal places, allows negative
    let val = ths.value; // Get the value of the input field

    // If the value doesn't match the regex, remove the invalid part
    if (!reg.test(val)) {
        // Remove everything after the second decimal place
        let validPart = val.match(/^-?[0-9]+(\.[0-9]{0,2})?/); // Extract valid part up to two decimals
        if (validPart) {
            $('#' + ths.id).val(validPart[0]); // Set the input to the valid part
        } else {
            if (val === "-") {
                $('#' + ths.id).val('-');
            } else {
                $('#' + ths.id).val(''); // If nothing valid, set input to empty

            }
        }
    }
}
$('.GstAmt').on('input', function () {

    fnvalidateGstAmtfield(this);

    sumGstAmounts();

});
$('.ValidateAmount').on('input change', function () {

    fnvalidateAmtfield(this);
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
$(document).on("change", '#VoucherDate', function () {
    GetVoucherEditStatus();
});
$(document).ready(function () {


    // Bind a change event to the SupplierInvoiceDate field
    $('#SupplierInvoiceDate').on('change', function () {
        var voucherDate = $('#VoucherDate').val();
        var supplierInvoiceDate = $(this).val();

        if (voucherDate && supplierInvoiceDate) {
            var voucherDateObj = convertToDate(voucherDate);
            var supplierDateObj = convertToDate(supplierInvoiceDate);

            if (supplierDateObj > voucherDateObj) {
                alert("Supplier Invoice Date must be less than or equal to Voucher Date.");
                $(this).val('');
            }
        }
    });
    $('#VoucherDate').on('change', function () {
        var supplierInvoiceDate = $('#SupplierInvoiceDate').val();
        var voucherDate = $(this).val();

        if (voucherDate && supplierInvoiceDate) {
            var voucherDateObj = convertToDate(voucherDate);
            var supplierDateObj = convertToDate(supplierInvoiceDate);

            if (supplierDateObj > voucherDateObj) {
                alert("Supplier Invoice Date must be less than or equal to Voucher Date.");
                $(this).val(voucherDate);
                $('#SupplierInvoiceDate').val('');
            }
        }
    });
    // Convert date string to a Date object
    function convertToDate(dateStr) {
        var dateParts = dateStr.split('/');
        // The date format is dd/mm/yyyy
        return new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);
    }

    // Regular expression for validating GST number format


    // Keypress event to restrict invalid characters
    GetVoucherEditStatus();
});
$('.gstNumber').on('input', function () {
    let currentValue = $(this).val().toUpperCase();  // Convert input to uppercase
    let validValue = '';  // To store the valid portion of the input

    // Loop through each character in the input
    for (let i = 0; i < currentValue.length; i++) {
        let char = currentValue[i];

        // Only allow alphanumeric characters (numbers 0-9 and letters A-Z)
        if (i < 2 && char.match(/[0-9]/)) {  // First two characters must be numbers
            validValue += char;
        } else if (i >= 2 && i <= 6 && char.match(/[A-Z]/)) {  // Next five characters must be letters
            validValue += char;
        } else if (i >= 7 && i <= 10 && char.match(/[0-9]/)) {  // Next four characters must be numbers
            validValue += char;
        } else if (i === 11 && char.match(/[A-Z]/)) {  // 12th character must be a letter
            validValue += char;
        } else if (i === 12 && char.match(/[1-9A-Z]/)) {  // 13th character must be alphanumeric (no zero)
            validValue += char;
        } else if (i === 13 && char === 'Z') {  // 14th character must be 'Z'
            validValue += char;
        } else if (i === 14 && char.match(/[0-9A-Z]/)) {  // 15th character must be alphanumeric
            validValue += char;
        }
        // Any invalid character will be skipped
    }

    // Update the input field with only the valid characters
    $(this).val(validValue);
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    // Check the final validity once the input is complete
    if (validValue.length === 15 && gstRegex.test(validValue)) {
        $('#gstValidationMessage').html('');  // Clear the message if valid
    } else if (validValue.length === 15) {
        $('#gstValidationMessage').html('Invalid GST Number');  // Show error if format is wrong
    } else {
        $('#gstValidationMessage').html('');  // Clear message while typing
    }
});
$('.gstNumber').on('change', function () {
    validateGstField(this);
});

function validateGstField(ths) {
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
    const gstValue = ths.value.toUpperCase(); // Convert to uppercase to handle both cases

    if (!gstRegex.test(gstValue)) {
        // If GSTIN is invalid, clear the input field
        $(ths).val('');
    }
}
function OpenPopupForEdit(maintaintypeId, LedgerRowId, VoucherUniqId, LedgerId, LedgerAmt, TrnSide) {
    if (true) {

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
            ClearSelection("BillCrDr", "Cr")
            document.getElementById("hdnTrnSide").value = LedgerTrnSide;
            document.getElementById("BillCrDr").value = LedgerTrnSide;
        },
        error: function (xhr, status, error) {
            console.error("Error loading cost center data:", error);
        }
    });
}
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
                    if (response.Result.length === 0) {
                        document.getElementById("BillByBillTxAmt").value = document.getElementById("trnFinGstLedgerTotal").value;
                    } else {
                        document.getElementById("btnAcceptBillSubmit").style.display = "block";
                    }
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
function fnvalidateAmtfield(ths) {
    
    const reg = /^[0-9]+(\.[0-9]{0,2})?$/; // Regex for numbers with up to 2 decimal places, allows negative
    let val = ths.value; // Get the value of the input field

    // If the value doesn't match the regex, remove the invalid part
    if (!reg.test(val)) {
        // Remove everything after the second decimal place
        let validPart = val.match(/^[0-9]+(\.[0-9]{0,2})?/); // Extract valid part up to two decimals
        if (validPart) {
            $('#' + ths.id).val(validPart[0]); // Set the input to the valid part
        } else {
            
                $('#' + ths.id).val(''); // If nothing valid, set input to empty

        }
    }
  
}

function ConfirmationAlert() {
    showSwalConfirmation('Save')
        .then((result) => {
            if (result === true) {
                $("#FormCreate").submit();

            }
        })
        .catch((error) => {
            console.error("Error:", error);
        });
}
function addGstLedgerRecord() {

    var errormsg = "";
    errormsg += validateField(PartyLedgerId) ? "" : "PartyLedgerId /n";
    errormsg += validateField(SupplierState) ? "" : "SupplierState. /n";
    errormsg += validateField(LedgerHeadId) ? "" : "LedgerHeadId /n";
    errormsg += validateField(Amount) ? "" : "Amount /n";
    if (errormsg === "") {
        let strAmount = document.getElementById("Amount").value;
        if (parseFloat(strAmount) > 0 && strAmount !== "") {
            InsertGSTLedgerData();
        }
        else {
            Swal.fire("Warning", "Please enter a valid Amount.", "warning");
            document.getElementById("Amount").focus();

        }
    }
}
function InsertGSTLedgerData() {

    var formLedgerData = new FormData();
    $('#fldParty input, #fldParty textarea').attr('readonly', true);
    $('#fldParty select').attr('disabled', true);
    $('#PartyLedgerId').attr('disabled', true);

    let rowId = document.getElementById('LedgerRowId').value;
    let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
    let transactionSide = 'Dr';
    let ledgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);
    let ledgerName = $("#LedgerHeadId option:selected").text();
    let ledgerId = document.getElementById('LedgerHeadId').value;
    let VocuherDate = document.getElementById('VoucherDate').value;
    let PartyLedgerId = document.getElementById('PartyLedgerId').value;
    let PartyState = document.getElementById('SupplierState').value;

    formLedgerData.append("LedgerRowId", rowId);
    formLedgerData.append("OrderBy", rowId);
    formLedgerData.append("VoucherUniqNumber", voucherUniqNumber);
    formLedgerData.append("TransactionSide", transactionSide);
    formLedgerData.append("TransactionAmount", ledgerTxAmt);
    formLedgerData.append("LedgerName", ledgerName);
    formLedgerData.append("LedgerId", ledgerId);
    formLedgerData.append("VocuherDate", VocuherDate);
    formLedgerData.append("PartyLedgerId", PartyLedgerId);
    formLedgerData.append("PartyState", PartyState);

    $.ajax({
        url: "/FinanceCommon/InsertGSTLedgerRecord",
        type: 'POST',
        data: formLedgerData,
        contentType: false,
        processData: false,
        success: function (response) {

            if (response.StatusCode === "Ok") {
                bindGSTLedgerDataToTable(response.Result);
                document.getElementById("LedgerRowId").value = parseInt(rowId) + 1;
                document.getElementById("Narration").value = response.Narration;
                $('#LedgerHeadId').val('0').trigger('change');
                document.getElementById("Amount").value = '0.00';
            }
            else {
                swal.fire("Warning", "Please try again!", "warning");
            }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });


};
function bindGSTLedgerDataToTable(data) {

    var tbody = '';
    var DrSum = 0.00;
    var CrSum = 0.00;

    var CGST = 0.00;
    var SGST = 0.00;
    var IGST = 0.00;
    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td><i class="btn ri-delete-bin-fill dltGSTLedger"  data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + '></i>' + item.LedgerName + '</td>';
            if (item.TransactionSide === 'Dr') {
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>';
                DrSum += parseFloat(Math.abs(item.TransactionAmount));

                document.getElementById("tblAddTotal").value = (DrSum).toFixed(2);
               
            } else {
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>';
                CrSum += parseFloat(Math.abs(item.TransactionAmount)); // Add to DrSum
            }
            SGST += parseFloat(Math.abs(item.SGSTAmt));
            CGST += parseFloat(Math.abs(item.CGSTAmt));
            IGST += parseFloat(Math.abs(item.IGSTAmt));
            tbody += '</tr>';
        }
        document.getElementById('ledgerAmt-0').value = IGST; // First row for IGST
        document.getElementById('ledgerAmt-1').value = CGST; // Second row for CGST
        document.getElementById('ledgerAmt-2').value = SGST; // Third row for SGST
        sumGstAmounts();
    }
    else {
        document.getElementById('ledgerAmt-0').value = 0; // First row for IGST
        document.getElementById('ledgerAmt-1').value = 0; // Second row for CGST
        document.getElementById('ledgerAmt-2').value = 0; // Third row for SGST
        document.getElementById("tblAddTotal").value = 0;
    }


    btnAccept = '<button type="button" id="btnAcceptVoucherData" class="btn btn-outline-success w-lg btn-border SaveVoucherData">Accept</button>'


    // Insert the constructed tbody into the table
    $('#tblGSTLedgerBody').html(tbody);
}
let currLedgerMaintainType = "";
let statestatus = "";
let VoucherFirstID = "";
function GetLedgerBasicInfo(ths) {
    
    var ledgerId = ths;
    var dtVoucherDate = document.getElementById("VoucherDate").value;
    let vtx = document.getElementById("VoucherTxId") ? document.getElementById("VoucherTxId").value : 0;
    if (vtx === 0) {
        statestatus = "false"

    } 
    if (VoucherFirstID === "") {
        VoucherFirstID = "1";
    }
    else {
        vtx=0
    }
    
    $.ajax({
        url: "/FinanceCommon/BindSupplierLedgerDetails",
        type: "GET",
        data: { LedgerId: ledgerId, VoucherDate: dtVoucherDate, VoucherTxId :vtx },
        success: function (result) {
            
            if (result === null || result === undefined) {
                document.getElementById("CurrentBalanceAmount").value = "0.00";

                currLedgerMaintainType = "";
            }
            else if (result.Status === "Ok") {
                
                if (result.Result !== null && result.Result.PartyOpeningBalance !== undefined) {

                    document.getElementById("CurrentBalanceAmount").value = result.Result.PartyOpeningBalance.toFixed(2) + ' ' + result.Result.strCrDrStatus;
                    document.getElementById("SupplierName").value = result.Result.SupplierName;
                    document.getElementById("SupplierRegType").value = result.Result.SupplierRegType;
                    document.getElementById("SupplierGST").value = result.Result.SupplierGST;
                    document.getElementById("SupplierCity").value = result.Result.SupplierCity;
                    document.getElementById("SupplierState").value = result.Result.SupplierState;
                    
                    $('#SupplierState').val(result.Result.SupplierState).trigger('change');
                    $('#SupplierState').attr('disabled', false);
                    statestatus = "false"
                    if (result.Result.SupplierState != 0) {
                        $('#SupplierState').attr('disabled', true);
                        statestatus ="true"
                    }
                    document.getElementById("SupplierAddress").value = result.Result.SupplierAddress;

                    currLedgerMaintainType = result.Result.LedgerMaintainTypeId;
                    document.getElementById("currLedgerMaintainType").value = currLedgerMaintainType;
                    
                    if (currLedgerMaintainType === "1") {
                        $('#btnViewBill').hide();
                    } else if (currLedgerMaintainType === "2") {
                        $('#btnViewBill').text("View Bill By Bill");
                    } else if (currLedgerMaintainType === "3") {
                        $('#btnViewBill').text("View Cost Center");
                    }
                   
                }
            }
            else {
                document.getElementById("CurrentBalanceAmount").value = "";

                currLedgerMaintainType = "";
                Swal.fire("Warning", "Unable to fetching Current Balance Amount.", "warning");

            }
        },
        error: function (xhr, status, error) {
            document.getElementById("CurrentBalanceAmount").value = "";

            currLedgerMaintainType = "";
            Swal.fire("Warning", "Unable to fetching Current Balance Amount.", "warning");
        }
    });
}

function DeleteGSTLedgerData(LedgerRowId, VoucherUniqId) {
    $.ajax({
        url: "/FinanceCommon/DeleteGSTLedgerRecord",
        type: 'POST',
        data: { RowID: LedgerRowId, VoucherUniqNumber: VoucherUniqId },
        success: function (response) {
            
            if (response.StatusCode === "Ok") {
               
                if (response.Result.length === 0) {
                    $('#fldParty input, #fldParty textarea').removeAttr('readonly');
                    $('#fldParty select').removeAttr('disabled');
                    $('#PartyLedgerId').removeAttr('disabled');
                    if (statestatus === "true") {
                        $('#SupplierState').attr('disabled', true);
                    }                    
                }
                bindGSTLedgerDataToTable(response.Result);
                sumGstAmounts();
                $('#LedgerHeadId').val('0').trigger('change');
                document.getElementById("Amount").value = '0.00';
                //document.getElementById("Narration").value = response.Narration;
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
                    bindEditGSTLedgerDataToTable(response.Result);
                    $('.PartyLedgerHeadId').attr('disabled', 'disabled');
                    $('.IsPartyDetails').attr('disabled', 'disabled');
                   
                }
                else {
                    $('#fldParty input, #fldParty textarea').attr('readonly', true);
                    $('#fldParty select').attr('disabled', true);
                    $('#PartyLedgerId').attr('disabled', true);
                    bindEditGSTLedgerDataToTable(response.Result);

                    // Enable the select element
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

function sumGstAmounts() {
    var total = document.getElementById('ledgerAmt-3').value || 0
    
    var totalAmount = document.getElementById("tblAddTotal").value || 0;
    if (total === "-") {
        total = parseFloat(0).toFixed(2);
    } else {
        total = parseFloat(total).toFixed(2);
    }
    
    totalAmount = parseFloat(totalAmount).toFixed(2);
    var stotal = parseFloat(total);
    var stotalAmount = parseFloat(totalAmount);
    var sfinalTotal = (parseFloat(stotal) + parseFloat(stotalAmount));
    var IGST = document.getElementById('ledgerAmt-0').value
    var CGST = document.getElementById('ledgerAmt-1').value
    var SGST = document.getElementById('ledgerAmt-2').value
    
    var finalTotal = (parseFloat(totalAmount) + parseFloat(total) + parseFloat(IGST) + parseFloat(CGST) + parseFloat(SGST)).toFixed(2);
    $('#trnFinGstLedgerTotal').val(finalTotal);
    $('#VoucherTxAmt').val(finalTotal);
    var s = (Math.round(sfinalTotal) - sfinalTotal).toFixed(2);
    document.getElementById("lblroundsuggestion").innerText = s;
}
function OpenBillByBillPopup() {
    $.ajax({
        url: "/FinanceCommon/OpenBillByBillPopup",
        type: "GET",
        data: {},
        success: function (result) {
            $("#MaintainTypeModalContent").html(result);
            $("#MaintainTypeModal").modal("show");
            $("#BillByBillRefTypeId").select2();

            var a = document.getElementById("trnFinGstLedgerTotal").value;
            document.getElementById("BillByBillTxAmt").value = parseFloat(a).toFixed(2);
            ClearSelection("BillCrDr", "Cr")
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
            document.getElementById("CostCenterTxAmt").value = parseFloat(document.getElementById("trnFinGstLedgerTotal").value).toFixed(2);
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
            document.getElementById("ChequeTxAmt").value = parseFloat(document.getElementById("trnFinGstLedgerTotal").value).toFixed(2);
        },
        error: function (xhr, status, error) {
            console.error("Error loading Cheque data:", error);
        }
    });
}
function ClearSelection(dropdownid) {

    if ($('#' + dropdownid).hasClass('select2-hidden-accessible')) {
        $('#' + dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $('#' + dropdownid).val("0");
    ;
    $('#' + dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}
function ClearSelection(dropdownid, defvalue) {

    if ($('#' + dropdownid).hasClass('select2-hidden-accessible')) {
        $('#' + dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $('#' + dropdownid).val(defvalue);
    ;
    $('#' + dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}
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
        let ledgerHeadId = document.getElementById('PartyLedgerId').value;
        let ledgerCrDrType = "Cr";
        let LedgerTxAmt = parseFloat(document.getElementById('trnFinGstLedgerTotal').value).toFixed(2);

        // Create FormData object
        var formBillByBill = new FormData();
        formBillByBill.append("BillByBillRefTypeId", billByBillRefTypeId);
        formBillByBill.append("BillByBillRefNo", billByBillRefNo);
        formBillByBill.append("BillCrDr", billCrDr);
        formBillByBill.append("BillByBillTxAmt", billByBillTxAmt);
        formBillByBill.append("BillByBillOrderBy", billByBillOrderBy);
        formBillByBill.append("LedgerRowId", 1);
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
                    // document.getElementById("Narration").value = response.Narration ?? "0";
                    document.getElementById("BillbyBillRowId").value = parseInt(billByBillOrderBy) + 1;

                    if (response.ModalStatus == 'Close') {
                        document.getElementById("BillbyBillRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
                        $('#fldParty input, #fldParty textarea').removeAttr('readonly');
                        $('#fldParty select').removeAttr('disabled');
                        $('#PartyLedgerId').removeAttr('disabled');
                        $('#SupplierState').removeAttr('disabled');
                        $("#FormCreate").submit();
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
        let billByBillOrderBy = document.getElementById('BillbyBillRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerHeadId = document.getElementById('EdtLedgerId').value;
        let ledgerCrDrType = "Cr";
        let LedgerTxAmt = parseFloat(document.getElementById('trnFinGstLedgerTotal').value).toFixed(2);

        // Create FormData object
        var formBillByBill = new FormData();
        formBillByBill.append("BillByBillRefTypeId", billByBillRefTypeId);
        formBillByBill.append("BillByBillRefNo", billByBillRefNo);
        formBillByBill.append("BillCrDr", billCrDr);
        formBillByBill.append("BillByBillTxAmt", billByBillTxAmt);
        formBillByBill.append("BillByBillOrderBy", billByBillOrderBy);
        formBillByBill.append("LedgerRowId", 1);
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
                    //document.getElementById("Narration").value = response.Narration;
                    document.getElementById("BillbyBillRowId").value = parseInt(billByBillOrderBy) + 1;

                    if (response.ModalStatus == 'Close') {
                        document.getElementById("BillbyBillRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
                        $('#fldParty input, #fldParty textarea').removeAttr('readonly');
                        $('#fldParty select').removeAttr('disabled');
                        $('#PartyLedgerId').removeAttr('disabled');
                        $('#SupplierState').removeAttr('disabled');
                        $("#FormEdit").submit();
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
function bindEditBillbyBillDataToTable(data) {
    document.getElementById("btnAcceptBillSubmit").style.display = "none";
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
    document.getElementById("trnFinGstLedgerTotal").val = document.getElementById("trnLedgerTotal").val
}
function DeleteCreateBillByBill(BilByBillid) {
    let ledgerCrDrType = "Cr";
    let LedgerTxAmt = parseFloat(document.getElementById('trnFinGstLedgerTotal').value).toFixed(2);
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
                    // document.getElementById("Narration").value = response.Narration;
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
    document.getElementById("btnAcceptBillSubmit").style.display = "none";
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
                    //   document.getElementById("Narration").value = response.Narration;
                    if (Math.abs(response.RemainingAmount) > 0) {
                        $('#spBillByBillClose').html('');
                    }
                    else {
                        $('#spBillByBillClose').html('<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>');
                        document.getElementById("btnAcceptBillSubmit").style.display = "block";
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
        let LedgerRowId = 1;
        let costCenterTxOrderBy = document.getElementById('CCRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerHeadId = document.getElementById('PartyLedgerId').value;
        let LedgerTxAmt = parseFloat(document.getElementById('trnFinGstLedgerTotal').value).toFixed(2);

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
                    //document.getElementById("Narration").value = response.Narration;
                    ClearSelection('CostCenterCategoryId', '0');
                    ClearSelection('CostCenterSubCategoryId', '0');

                    document.getElementById("CCRowId").value = parseInt(costCenterTxOrderBy) + 1;

                    if (response.ModalStatus == 'Close') {
                        document.getElementById("CCRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
                        $('#fldParty input, #fldParty textarea').removeAttr('readonly');
                        $('#fldParty select').removeAttr('disabled');
                        $('#PartyLedgerId').removeAttr('disabled');
                        $('#SupplierState').removeAttr('disabled');
                        $("#FormCreate").submit();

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
        let LedgerRowId = 1;
        let costCenterTxOrderBy = document.getElementById('CCRowId').value;
        let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
        let ledgerHeadId = document.getElementById('EdtLedgerId').value;
        let LedgerTxAmt = parseFloat(document.getElementById('trnFinGstLedgerTotal').value).toFixed(2);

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
                    //  document.getElementById("Narration").value = response.Narration;
                    ClearSelection('CostCenterCategoryId', '0');
                    ClearSelection('CostCenterSubCategoryId', '0');

                    document.getElementById("CCRowId").value = parseInt(costCenterTxOrderBy) + 1;

                    if (response.ModalStatus == 'Close') {
                        document.getElementById("CCRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
                        $('#fldParty input, #fldParty textarea').removeAttr('readonly');
                        $('#fldParty select').removeAttr('disabled');
                        $('#PartyLedgerId').removeAttr('disabled');
                        $('#SupplierState').removeAttr('disabled');
                        $("#FormEdit").submit();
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
function DeleteCostCenter(TempCostCenterId) {
    let LedgerTxAmt = parseFloat(document.getElementById('trnFinGstLedgerTotal').value).toFixed(2);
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
                    // document.getElementById("Narration").value = response.Narration;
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
    let LedgerTxAmt = parseFloat(document.getElementById('trnFinGstLedgerTotal').value).toFixed(2);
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
                    //   document.getElementById("Narration").value = response.Narration;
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

//// For edit
function bindEditGSTLedgerDataToTable(data) {


    var tbody = '';
    var DrSum = 0.00;
    var CrSum = 0.00;

    var CGST = 0.00;
    var SGST = 0.00;
    var IGST = 0.00;
    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td><i class="btn ri-delete-bin-fill dltGSTLedger"  data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + '></i>' + item.LedgerName + '</td>';
            if (item.TransactionSide === 'Dr') {
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>';
                DrSum += parseFloat(Math.abs(item.TransactionAmount));

                document.getElementById("tblAddTotal").value = (DrSum).toFixed(2);
                sumGstAmounts();
            } else {
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>';
                CrSum += parseFloat(Math.abs(item.TransactionAmount)); // Add to DrSum
            }

            tbody += '</tr>';
        }

    }
    else {
        document.getElementById('ledgerAmt-0').value = 0; // First row for SGST
        document.getElementById('ledgerAmt-1').value = 0; // Second row for CGST
        document.getElementById('ledgerAmt-2').value = 0; // Third row for IGST
        document.getElementById("tblAddTotal").value = 0;
    }


    btnAccept = '<button type="button" id="btnAcceptVoucherData" class="btn btn-outline-success w-lg btn-border SaveVoucherData">Accept</button>'


    // Insert the constructed tbody into the table
    $('#tblGSTLedgerBody').html(tbody);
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

// For Voucher edit right start
function GetVoucherEditStatus() {

    var _VoucherId = document.getElementById("VoucherId") ? document.getElementById("VoucherId").value : 0;
    var _VoucherDate = document.getElementById("VoucherDate") ? document.getElementById("VoucherDate").value : 0;

    $.ajax({
        url: "/FinanceCommon/BindValidVoucherStatus",
        type: "GET",
        data: { VoucherId: _VoucherId, VoucherDate: _VoucherDate },
        success: function (data) {

            $('.GSTAdd').show();
            $("#btnUpdatePurchaseVoucher").show();
            $(".SavePurchaseVoucherData").show();
            if (data.Result == "No") {
                $("#btnUpdatePurchaseVoucher").hide();
                $(".SavePurchaseVoucherData").hide();
                $('.GSTAdd').hide();
                swal.fire("Warning", "Voucher cannot be edited as the allowed edit days have passed.", "warning");
            }

        },
        error: function (xhr, status, error) {
            console.error("Error loading cost center data:", error);
        }
    });
}
// For Voucher edit right End