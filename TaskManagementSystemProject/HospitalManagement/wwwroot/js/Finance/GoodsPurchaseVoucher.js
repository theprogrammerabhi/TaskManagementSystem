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
            GetVoucherEditStatus();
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

    var supplierInvoiceDateElement = document.getElementById("SupplierInvoiceDate");
    if (supplierInvoiceDateElement && supplierInvoiceDateElement.disabled === false) {
        GetVoucherEditStatus();
    }
});

//$(document).on("change", '#VoucherDate', function () {
//    debugger;
    
//});
$(document).on('click', '.GSTAdd', function () {
    addGstLedgerRecord();
});
$(document).on('click', '#btnViewBill', function () {
    debugger;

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

});
$(document).on('click', '#btnAcceptPurchaseVoucher', function () {
    debugger;
    var errormsg = "";
    var currLedgerMaintainType = document.getElementById("currLedgerMaintainType").value;
    var tblAddTotal = document.getElementById("trnFinGstLedgerTotal").value;
    errormsg += validateField(Narration) ? "" : "Narration /n";
    if (errormsg === "") {
        if (parseFloat(tblAddTotal) > 0 && tblAddTotal !== "") {
            if (currLedgerMaintainType !== "") {
                if (parseInt(currLedgerMaintainType) >= 1) {
                    if (parseInt(currLedgerMaintainType) === 2) {
                        OpenBillByBillPopup("Create");
                    }
                    else if (parseInt(currLedgerMaintainType) === 3) {
                        OpenCostCenterPopup("Create");
                    }
                    else if (parseInt(currLedgerMaintainType) === 4) {
                        OpenChequePopup();
                    }
                    else {
                        ConfirmationAlert();
                    }
                }
                else {
                    ConfirmationAlert();
                }
            }
        }
    }


});
$(document).on('click', '#btnUpdatePurchaseVoucher', function () {
    debugger;
    var errormsg = "";
    var tblAddTotal = document.getElementById("trnFinGstLedgerTotal").value
    errormsg += validateField(Narration) ? "" : "Narration /n";
    if (errormsg === "") {
        if (parseFloat(tblAddTotal) > 0 && tblAddTotal !== "") {
            if (currLedgerMaintainType !== "") {
                if (parseInt(currLedgerMaintainType) >= 1) {
                    if (parseInt(currLedgerMaintainType) === 2) {
                        OpenBillByBillPopup("Edit");
                    }
                    else if (parseInt(currLedgerMaintainType) === 3) {
                        OpenCostCenterPopup("Edit");
                    }
                    else if (parseInt(currLedgerMaintainType) === 4) {
                        OpenChequePopup();
                    }
                    else {
                        ConfirmationAlertUpdate();
                    }
                }
                else {
                    ConfirmationAlertUpdate();
                }
            }
        }
    }


});
$(document).on('click', '.dltGSTLedger', function () {
    debugger;
    var ledgerRowId = $(this).data('ledger-row-id');
    var voucherUniqNumber = $(this).data('voucher-uniq-number');
    DeleteGSTLedgerData(ledgerRowId, voucherUniqNumber)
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
    debugger;
    //fnvalidateGstAmtfield(this);
    sumGstAmounts();

});

$('.ValidateAmount').on('change', function () {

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
//$(document).ready(function () {


//    // Bind a change event to the SupplierInvoiceDate field
//    $('#SupplierInvoiceDate').on('change', function () {
//        var voucherDate = $('#VoucherDate').val();
//        var supplierInvoiceDate = $(this).val();

//        if (voucherDate && supplierInvoiceDate) {
//            var voucherDateObj = convertToDate(voucherDate);
//            var supplierDateObj = convertToDate(supplierInvoiceDate);

//            if (supplierDateObj > voucherDateObj) {
//                alert("Supplier Invoice Date must be less than or equal to Voucher Date.");
//                $(this).val('');
//            }
//        }
//    });
//    $('#VoucherDate').on('change', function () {
//        var supplierInvoiceDate = $('#SupplierInvoiceDate').val();
//        var voucherDate = $(this).val();

//        if (voucherDate && supplierInvoiceDate) {
//            var voucherDateObj = convertToDate(voucherDate);
//            var supplierDateObj = convertToDate(supplierInvoiceDate);

//            if (supplierDateObj > voucherDateObj) {
//                alert("Supplier Invoice Date must be less than or equal to Voucher Date.");
//                $(this).val(voucherDate);
//                $('#SupplierInvoiceDate').val('');
//            }
//        }
//    });
//    // Convert date string to a Date object
//    function convertToDate(dateStr) {
//        var dateParts = dateStr.split('/');
//        // The date format is dd/mm/yyyy
//        return new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);
//    }

//    if (document.getElementById("supplierInvoiceDate").ariaDisabled == "true")
//        GetVoucherEditStatus();

//    // Regular expression for validating GST number format
//    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

//    // Keypress event to restrict invalid characters
//    $('.gstNumber').on('input', function () {
//        let currentValue = $(this).val().toUpperCase();  // Convert input to uppercase
//        let validValue = '';  // To store the valid portion of the input

//        // Loop through each character in the input
//        for (let i = 0; i < currentValue.length; i++) {
//            let char = currentValue[i];

//            // Only allow alphanumeric characters (numbers 0-9 and letters A-Z)
//            if (i < 2 && char.match(/[0-9]/)) {  // First two characters must be numbers
//                validValue += char;
//            } else if (i >= 2 && i <= 6 && char.match(/[A-Z]/)) {  // Next five characters must be letters
//                validValue += char;
//            } else if (i >= 7 && i <= 10 && char.match(/[0-9]/)) {  // Next four characters must be numbers
//                validValue += char;
//            } else if (i === 11 && char.match(/[A-Z]/)) {  // 12th character must be a letter
//                validValue += char;
//            } else if (i === 12 && char.match(/[1-9A-Z]/)) {  // 13th character must be alphanumeric (no zero)
//                validValue += char;
//            } else if (i === 13 && char === 'Z') {  // 14th character must be 'Z'
//                validValue += char;
//            } else if (i === 14 && char.match(/[0-9A-Z]/)) {  // 15th character must be alphanumeric
//                validValue += char;
//            }
//            // Any invalid character will be skipped
//        }

//        // Update the input field with only the valid characters
//        $(this).val(validValue);

//        // Check the final validity once the input is complete
//        if (validValue.length === 15 && gstRegex.test(validValue)) {
//            $('#gstValidationMessage').html('');  // Clear the message if valid
//        } else if (validValue.length === 15) {
//            $('#gstValidationMessage').html('Invalid GST Number');  // Show error if format is wrong
//        } else {
//            $('#gstValidationMessage').html('');  // Clear message while typing
//        }
//    });
//});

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
function fnvalidateAmtfield(ths) {
    const reg = /^[0-9]+(\.[0-9]+)?$/; // Regex to allow numbers and decimals
    let j = "";
    var val = ths.value; // Get the value of the input field
    j = ths.id; // Get the ID of the input field

    // Check if the value matches the regex
    if (!reg.test(val)) {
        $('#' + j).val(0); // If the value doesn't match, set it to 0
    }
    //else {
    //    // If the value matches the regex, format to 2 decimals
    //    $('#' + j).val(parseFloat(val).toFixed(2)); // Round to 2 decimal places
    //}



}

function numbersWithDecimalItemQty(evt) {
    var indexNo = document.getElementById("NoOfDecimal").value;
    var charCode = (evt.which) ? evt.which : evt.keyCode;
    var inputValue = evt.target.value;
    if (indexNo > 0) {
        if ((charCode >= 48 && charCode <= 57) || charCode === 46) {
            var dotSplit = inputValue.split('.');
            if (dotSplit.length > 1 && dotSplit[1].length >= indexNo) {
                return false;
            }
            return true;
        }
        return false;
    }
    else {
        if ((charCode >= 48 && charCode <= 57)) {

            return true;
        }
        return false;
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
function ConfirmationAlertUpdate() {
    showSwalConfirmation('Update')
        .then((result) => {
            if (result === true) {
                $("#FormEdit").submit();

            }
        })
        .catch((error) => {
            console.error("Error:", error);
        });
}
function addGstLedgerRecord() {
    debugger;
    var errormsg = "";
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
    debugger;
    var formLedgerData = new FormData();

    let rowId = document.getElementById('LedgerRowId').value;
    let partyLedgerId = document.getElementById('PartyLedgerId').value;
    let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
    let transactionSide = 'Dr';
    let ledgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);
    let ledgerName = $("#LedgerHeadId option:selected").text();
    let ledgerId = document.getElementById('LedgerHeadId').value;
    let VocuherDate = document.getElementById('VoucherDate').value;
    let iGSTAmt = document.getElementById('LedgerIGST').value;
    let sGSTAmt = document.getElementById('LedgerSGST').value;
    let cGSTAmt = document.getElementById('LedgerCGST').value;

    formLedgerData.append("LedgerRowId", rowId);
    formLedgerData.append("OrderBy", rowId);
    formLedgerData.append("VoucherUniqNumber", voucherUniqNumber);
    formLedgerData.append("TransactionSide", transactionSide);
    formLedgerData.append("TransactionAmount", ledgerTxAmt);
    formLedgerData.append("LedgerName", ledgerName);
    formLedgerData.append("LedgerId", ledgerId);
    formLedgerData.append("VocuherDate", VocuherDate);
    formLedgerData.append("PartyLedgerId", partyLedgerId);
    formLedgerData.append("IGSTAmt", iGSTAmt);
    formLedgerData.append("SGSTAmt", sGSTAmt);
    formLedgerData.append("CGSTAmt", cGSTAmt);

    $.ajax({
        url: "/TrnGoodsPurchaseVoucher/InsertGSTLedgerRecord",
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

    debugger;
    var tbody = '';
    var DrSum = 0.00;
    var CrSum = 0.00;

    var CGST = 0.00;
    var SGST = 0.00;
    var IGST = 0.00;
    var itemTotalwithTaxAmt = document.getElementById('ItemTotalwithTaxAmt').value;
    var TotalAmt = 0.00;

    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            tbody += '<td><i class="btn ri-delete-bin-fill dltGSTLedger"  data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + '></i>' + item.LedgerName + '</td>';
            if (item.TransactionSide === 'Dr') {
                debugger;
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>';
                DrSum += parseFloat(Math.abs(item.TransactionAmount));
                DrSumwithtax = parseFloat(Math.abs(item.TransactionAmount));

                document.getElementById("tblAddTotal").value = (parseFloat(Math.abs(document.getElementById('ItemTotalwithTaxAmt').value)) + (DrSum)).toFixed(2);

            } else {
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>';
                CrSum += parseFloat(Math.abs(item.TransactionAmount)); // Add to DrSum
            }
            SGST += parseFloat(Math.abs(item.SGSTAmt));
            CGST += parseFloat(Math.abs(item.CGSTAmt));
            IGST += parseFloat(Math.abs(item.IGSTAmt));
            document.getElementById("tblAddTotal").value = (parseFloat(Math.abs(document.getElementById('tblAddTotal').value)) + (SGST + CGST + IGST)).toFixed(2);
            sumGstAmounts();
            tbody += '</tr>';
        }



        // Update GST fields
        document.getElementById('LedgerSGST').value = SGST.toFixed(2);
        document.getElementById('LedgerCGST').value = CGST.toFixed(2);
        document.getElementById('LedgerIGST').value = IGST.toFixed(2);
        document.getElementById('LedgerTotalAmt').value = (DrSum).toFixed(2);
        document.getElementById('LedgerTotalAmtWithTax').value = (SGST + CGST + IGST + DrSum).toFixed(2);

        if (!isNaN(itemTotalwithTaxAmt)) {
            TotalAmt = (SGST + CGST + IGST + DrSum + parseFloat(Math.abs(itemTotalwithTaxAmt))).toFixed(2);
        }
        else {
            TotalAmt = (SGST + CGST + IGST + DrSum);
        }

        $('#tblAddTotal').val(TotalAmt);
        //$('#trnFinGstLedgerTotal').val(document.getElementById('tblAddTotal').value);
        // sumGstAmounts();

        // Update ledger amount fields
        document.getElementById('ledgerAmt-0').value = (parseFloat(Math.abs(document.getElementById('ItemIGST').value)) + IGST).toFixed(2); // First row for IGST
        document.getElementById('ledgerAmt-1').value = (parseFloat(Math.abs(document.getElementById('ItemCGST').value)) + CGST).toFixed(2); // Second row for CGST
        document.getElementById('ledgerAmt-2').value = (parseFloat(Math.abs(document.getElementById('ItemSGST').value)) + SGST).toFixed(2); // Third row for SGST
        $('#PartyIGSTAmt').val(document.getElementById('ledgerAmt-0').value);
        $('#PartyCGSTAmt').val(document.getElementById('ledgerAmt-1').value);
        $('#PartySGSTAmt').val(document.getElementById('ledgerAmt-2').value);



    } else {
        // Reset values if no data
        document.getElementById('ledgerAmt-0').value = parseFloat(Math.abs(document.getElementById('ItemIGST').value)).toFixed(2);
        document.getElementById('ledgerAmt-1').value = parseFloat(Math.abs(document.getElementById('ItemCGST').value)).toFixed(2);
        document.getElementById('ledgerAmt-2').value = parseFloat(Math.abs(document.getElementById('ItemSGST').value)).toFixed(2);
        document.getElementById("tblAddTotal").value = parseFloat(Math.abs(document.getElementById('ItemTotalwithTaxAmt').value)).toFixed(2);


    }





    btnAccept = '<button type="button" id="btnAcceptVoucherData" class="btn btn-outline-success w-lg btn-border SaveVoucherData">Accept</button>'


    // Insert the constructed tbody into the table
    $('#tblGSTLedgerBody').html(tbody);
}
let currLedgerMaintainType = "";
let statestatus = "";
let VoucherFirstID = "";
function GetLedgerBasicInfo(ths) {
    debugger;
    var ledgerId = ths;
    var voucherId = document.getElementById("VoucherId").value;
    var dtVoucherDate = document.getElementById("VoucherDate").value;
    let vtx = document.getElementById("VoucherTxId") ? document.getElementById("VoucherTxId").value : 0;
    if (vtx === 0) {
        statestatus = "false"

    }
    if (VoucherFirstID === "") {
        VoucherFirstID = "1";
    }
    else {
        vtx = 0
    }
    $.ajax({
        url: "/FinanceCommon/BindSupplierLedgerDetails",
        type: "GET",
        data: { LedgerId: ledgerId, VoucherDate: dtVoucherDate, VoucherId: voucherId, VoucherTxId: vtx },
        success: function (result) {
            if (result === null || result === undefined) {
                document.getElementById("CurrentBalanceAmount").value = "0.00";

                currLedgerMaintainType = "";
            }
            else if (result.Status === "Ok") {

                if (result.Result !== null && result.Result.PartyOpeningBalance !== undefined) {

                    document.getElementById("CurrentBalanceAmount").value = result.Result.PartyOpeningBalance.toFixed(2) + ' ' + result.Result.strCrDrStatus;
                    currLedgerMaintainType = result.Result.LedgerMaintainTypeId;
                    document.getElementById("currLedgerMaintainType").value = currLedgerMaintainType;

                    debugger;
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
    debugger;
    $.ajax({
        url: "/FinanceCommon/DeleteGSTLedgerRecord",
        type: 'POST',
        data: { RowID: LedgerRowId, VoucherUniqNumber: VoucherUniqId },
        success: function (response) {

            if (response.StatusCode === "Ok") {
                debugger;
                bindGSTLedgerDataToTable(response.Result);
                sumGstAmounts();
                $('#LedgerHeadId').val('0').trigger('change');
                document.getElementById("Amount").value = '0.00';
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


function sumGstAmounts() {
    debugger;

    var total = document.getElementById('ledgerAmt-3').value || 0
    var totalAmount = document.getElementById("tblAddTotal").value || 0;
    if (total === "-") {
        total = parseFloat(0).toFixed(2);
    } else {
        total = parseFloat(total).toFixed(2);
    }
    var ItemAmount = document.getElementById("ItemTotalwithTaxAmt").value || 0;
    var LedgerAmount = document.getElementById("LedgerTotalAmtWithTax").value || 0;
    total = parseFloat(total).toFixed(2);
    totalAmount = parseFloat(totalAmount).toFixed(2);
    var stotal = parseFloat(total);
    var stotalAmount = parseFloat(totalAmount);
    var sfinalTotal = (parseFloat(stotal) + parseFloat(stotalAmount));
    var finalTotal = (parseFloat(totalAmount) + parseFloat(total)).toFixed(2);
    $('#trnFinGstLedgerTotal').val(finalTotal);
    $('#VoucherTxAmt').val(finalTotal);
    $('#ItemTotalwithTaxAmt').val(ItemAmount);
    $('#LedgerTotalAmtWithTax').val(LedgerAmount);
    var s = (Math.round(sfinalTotal) - sfinalTotal).toFixed(2);
    document.getElementById("lblroundsuggestion").innerText = s;
    //if (Math.round(sfinalTotal) > sfinalTotal) {
    //    document.getElementById("lblroundsuggestion").innerText = s;
    //}
    //else {
    //    var negativeRoundingDifference = -parseFloat(s);
    //    document.getElementById("lblroundsuggestion").innerText = negativeRoundingDifference.toFixed(2);
    //}
}

//----------------------------------------------------Service Voucher------------------------------//

$('.ItemTotalAmt').on('input', function () {

    CalculateItemTotalAmt();

});
function CalculateItemTotalAmt() {
    var Rate = document.getElementById('Rate').value || 0
    var Quantity = document.getElementById("Quantity").value || 0;

    var finalTotal = (parseFloat(Rate) * parseFloat(Quantity)).toFixed(2);
    $('#ItemAmount').val(finalTotal);


}
$('.ItemRateCal').on('input', function () {

    CalculateItemRate();

});
function CalculateItemRate() {
    var ItemAmount = document.getElementById('ItemAmount').value || 0
    var Quantity = document.getElementById("Quantity").value || 0;
    if (Quantity > 0) {
        var finalRate = (parseFloat(ItemAmount) / parseFloat(Quantity)).toFixed(2);
        $('#Rate').val(finalRate);
    }
    else {
        Swal.fire("Warning", "Quantity Should be greater than 0", "warning");
        document.getElementById("Quantity").focus();
        $('#ItemAmount').val('0.00');
    }


}
function GetItemRate(ths) {
    debugger;
    var errormsg = "";
    var itemId = ths;
    //let ItemId1 = document.getElementById('ItemId').value;
    errormsg += validateField(ItemId) ? "" : "ItemId /n";




    if (errormsg === "") {
        $.ajax({
            url: "/TrnGoodsPurchaseVoucher/GetItemRate",
            type: 'POST',
            data: { ItemId: itemId },
            //contentType: false,
            //processData: false,
            success: function (response) {

                if (response.StatusCode === "Ok") {


                    document.getElementById("Rate").value = response.Result.ItemRate;
                    document.getElementById("NoOfDecimal").value = response.Result.NoOfDecimal;

                }
                else {
                    swal.fire("Warning", "Please try again!", "warning");
                }
            },
            error: function (xhr, status, error) {
                swal.fire("Error", "An error occurred while processing your request.", "error");
            }
        });
    }
    //else {
    //    Swal.fire("Warning", "Please Select Item.", "warning");
    //    document.getElementById("ItemId").focus();

    //}
}
$(document).on('click', '.ItemAdd', function () {
    addItemRecord();
});

$(document).on('click', '.dltItem', function () {
    debugger;
    var ItemTxId = $(this).data('item-row-id');
    var voucherUniqNumber = $(this).data('voucher-uniq-number');
    DeleteItemLedgerData(ItemTxId, voucherUniqNumber)
});
function addItemRecord() {

    var errormsg = "";
    errormsg += validateField(PartyLedgerId) ? "" : "PartyLedgerId /n";
    errormsg += validateField(ItemId) ? "" : "ItemId /n";
    // errormsg += validateField(PurchaseLedgerHeadId) ? "" : "PurchaseLedgerHeadId /n";
    errormsg += validateField(Quantity) ? "" : "Quantity /n";
    errormsg += validateField(Rate) ? "" : "Rate /n";


    errormsg += validateField(Amount) ? "" : "Amount /n";
    if (errormsg === "") {
        let strAmount = document.getElementById("ItemAmount").value;
        if (parseFloat(strAmount) > 0 && strAmount !== "") {
            InsertItemData();
        }
        else {
            Swal.fire("Warning", "Please enter a valid Amount.", "warning");
            document.getElementById("Amount").focus();

        }
    }
}
function InsertItemData() {

    var formLedgerData = new FormData();

    let rowId = document.getElementById('ItemTxId').value;
    let voucherUniqNumber = document.getElementById('VoucherUniqNumber').value;
    let voucherDate = document.getElementById('VoucherDate').value;
    let PartyLedgerId = document.getElementById('PartyLedgerId').value;
    //let transactionSide = 'Dr';
    //let ledgerTxAmt = parseFloat(document.getElementById('Amount').value).toFixed(2);
    let ItemName = $("#ItemId option:selected").text();
    let ItemId = document.getElementById('ItemId').value;
    // let PurchaseLedgerHeadId = document.getElementById('PurchaseLedgerHeadId').value;
    let Quantity = document.getElementById('Quantity').value;
    let Rate = document.getElementById('Rate').value;
    let ItemAmount = document.getElementById('ItemAmount').value;
    let Description = document.getElementById('ItemDescription').value;

    formLedgerData.append("ItemTxId", rowId);

    formLedgerData.append("VoucherDate", voucherDate);
    formLedgerData.append("PartyLedgerId", PartyLedgerId);
    formLedgerData.append("VoucherUniqNumber", voucherUniqNumber);
    formLedgerData.append("ItemId", ItemId);
    formLedgerData.append("ItemName", ItemName);

    formLedgerData.append("Quantity", Quantity);
    formLedgerData.append("Rate", Rate);
    formLedgerData.append("Amount", ItemAmount);
    formLedgerData.append("ItemDescription", Description);

    $.ajax({
        url: "/TrnGoodsPurchaseVoucher/InsertItemRecord",
        type: 'POST',
        data: formLedgerData,
        contentType: false,
        processData: false,
        success: function (response) {

            if (response.StatusCode === "Ok") {

                bindItemDataToTable(response.Result);
                document.getElementById("ItemTxId").value = parseInt(rowId) + 1;
                document.getElementById("Narration").value = response.Narration;

                document.getElementById("ItemAmount").value = '0.00';
                document.getElementById("Rate").value = '0.00';
                document.getElementById("Quantity").value = '0';
                document.getElementById("ItemDescription").value = "";
                $('#ItemId').val('0').trigger('change');
                //const ddlItemId = $("#ItemId");
                //ddlItemId.val('').trigger('change');



            }
            else if (response.StatusCode === "NotOk") {
                swal.fire("Warning", response.Result, "warning");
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
function bindItemDataToTable(data) {

    debugger;
    var tbody = '';
    var DrSum = 0.00;
    var CrSum = 0.00;

    var CGST = 0.00;
    var SGST = 0.00;
    var IGST = 0.00;
    var ItemTotal = 0.00;
    var ItemTotalwithTax = 0.00;

    var TotalAmt = 0.00;
    var ledgerTotalAmtWithTax = document.getElementById("LedgerTotalAmtWithTax").value;
    //var StateCode = document.getElementById("StateCode").value
    if (data.length > 0) {
        tbody += '<tr class="bg-info-subtle">';
        tbody += '<th>S.NO</th>';
        tbody += '<th>Item Name</th>';
        tbody += '<th>HSN Code</th>';
        tbody += '<th>Quantity</th>';
        tbody += '<th>Rate </th>';
        tbody += '<th>Taxable Amount</th>';
        if (data[0].StateCode < 24) {
            tbody += '<th>CGST</th>';
            tbody += '<th>SGST</th>';
        }
        else {
            tbody += '<th>IGST</th>';
        }
        tbody += '<th>Total Amount</th>';
        /*tbody += '<th>Cess Tax</th>';*/
        tbody += '<th>Purchase Ledger</th>';
        tbody += '<th>Discription</th>';
        tbody += '<th>Action</th>';
        tbody += '</tr>';
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            var TotalAmount = 0;
            if (item.StateCode < 24) {
                TotalAmount = item.Amount + item.SGSTAmt + item.CGSTAmt;

            }
            else {
                TotalAmount = item.Amount + item.IGSTAmt;
            }
            var j = i + 1;
            tbody += '<tr >';
            tbody += '<td>' + j + '</td>';
            tbody += '<td>' + item.ItemName + '</td>';
            tbody += '<td>' + item.HSNCode + '</td>';
            tbody += '<td>' + item.Quantity + '</td>';
            tbody += '<td>' + item.Rate + '</td>';
            tbody += '<td>' + item.Amount + '</td>';
            if (item.StateCode < 24) {
                tbody += '<td>' + item.CGSTAmt + '(' + item.CGSTPer + ')' + '</td>';
                tbody += '<td>' + item.SGSTAmt + '(' + item.SGSTPer + ')' + '</td>';
            }
            else {
                tbody += '<td>' + item.IGSTAmt + '(' + item.IGSTPer + ')' + '</td>';
            }


            tbody += '<td>' + TotalAmount.toFixed(2) + '</td>';
            /*tbody += '<td>' + item.IGSTAmt + '(' + item.IGSTPer + ')' + '</td>';*/
            tbody += '<td>' + item.PartyLedgerName + '</td>';
            tbody += '<td>' + item.ItemDescription + '</td>';
            tbody += '<td><i class="btn ri-delete-bin-fill dltItem"  data-item-row-id=' + parseInt(item.ItemTxId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + '></i></td>';
            tbody += '</tr>';


            SGST += parseFloat(Math.abs(item.SGSTAmt));
            CGST += parseFloat(Math.abs(item.CGSTAmt));
            IGST += parseFloat(Math.abs(item.IGSTAmt));
            ItemTotal += parseFloat(Math.abs(item.Amount));
            ItemTotalwithTax += parseFloat(Math.abs(TotalAmount));

        }
        tbody += '<tr>';
        tbody += '<td></td>';
        tbody += '<td></td>';
        tbody += '<td></td>';
        tbody += '<td></td>';
        tbody += '<td><b>Total</b></td>';
        tbody += '<td><b>' + ItemTotal.toFixed(2) + '</b></td>';
        if (data[0].StateCode < 24) {
            tbody += '<td><b>' + CGST.toFixed(2) + '</b></td>';
            tbody += '<td><b>' + SGST.toFixed(2) + '</b></td>';
        }
        else {
            tbody += '<td><b>' + IGST.toFixed(2) + '</b></td>';
        }
        tbody += '<td><b>' + ItemTotalwithTax.toFixed(2) + '</b></td>';
        /* tbody += '<td></td>';*/
        tbody += '<td></td>';
        tbody += '<td></td>';
        tbody += '<td></td>';
        tbody += '</tr>';




        // Update fields
        document.getElementById('ItemSGST').value = SGST.toFixed(2);
        document.getElementById('ItemCGST').value = CGST.toFixed(2);
        document.getElementById('ItemIGST').value = IGST.toFixed(2);
        document.getElementById('ItemTotalAmt').value = ItemTotal.toFixed(2);
        // document.getElementById('ItemTotalAmt').value = ItemTotalwithTax.toFixed(2);
        document.getElementById('ItemTotalwithTaxAmt').value = ItemTotalwithTax.toFixed(2)

        document.getElementById('ledgerAmt-0').value = (parseFloat(Math.abs(document.getElementById('LedgerIGST').value)) + IGST).toFixed(2);
        document.getElementById('ledgerAmt-1').value = (parseFloat(Math.abs(document.getElementById('LedgerCGST').value)) + CGST).toFixed(2);
        document.getElementById('ledgerAmt-2').value = (parseFloat(Math.abs(document.getElementById('LedgerSGST').value)) + SGST).toFixed(2);
        if (!isNaN(ledgerTotalAmtWithTax)) {
            TotalAmt = (parseFloat(Math.abs(ItemTotalwithTax)) + parseFloat(Math.abs(ledgerTotalAmtWithTax))).toFixed(2);
        }
        else {
            TotalAmt = ItemTotalwithTax.toFixed(2);
        }
        $('#tblAddTotal').val(TotalAmt);
        //document.getElementById("tblAddTotal").value = (parseFloat(Math.abs(document.getElementById('LedgerTotalAmtWithTax').value)) + parseFloat(Math.abs(document.getElementById('ItemTotalwithTaxAmt').value))).toFixed(2);
        sumGstAmounts();




        $('#PartyIGSTAmt').val(document.getElementById('ledgerAmt-0').value);
        $('#PartyCGSTAmt').val(document.getElementById('ledgerAmt-1').value);
        $('#PartySGSTAmt').val(document.getElementById('ledgerAmt-2').value);


        //document.getElementById("tblAddTotal").value = (parseFloat(Math.abs(document.getElementById('ItemTotalAmt').value)) + (DrSum)).toFixed(2);
    } else {
        // Reset values if no data
        document.getElementById('ledgerAmt-0').value = parseFloat(Math.abs(document.getElementById('LedgerIGST').value)).toFixed(2);
        document.getElementById('ledgerAmt-1').value = parseFloat(Math.abs(document.getElementById('LedgerCGST').value)).toFixed(2);
        document.getElementById('ledgerAmt-2').value = parseFloat(Math.abs(document.getElementById('LedgerSGST').value)).toFixed(2);
        document.getElementById("tblAddTotal").value = parseFloat(Math.abs(document.getElementById('LedgerTotalAmtWithTax').value)).toFixed(2);

    }


    btnAccept = '<button type="button" id="btnAcceptVoucherData" class="btn btn-outline-success w-lg btn-border SaveVoucherData">Accept</button>'


    // Insert the constructed tbody into the table
    $('#tblItemsDetailsBody').html(tbody);
}

function DeleteItemLedgerData(ItemTxId, VoucherUniqId) {
    debugger;
    $.ajax({
        url: "/TrnGoodsPurchaseVoucher/DeleteItemRecord",
        type: 'POST',
        data: { RowID: ItemTxId, VoucherUniqNumber: VoucherUniqId },
        success: function (response) {

            if (response.StatusCode === "Ok") {

                bindItemDataToTable(response.Result);
                sumGstAmounts();
                // CalculateItemTotal();
                $('#ItemId').val('0').trigger('change');
                document.getElementById("ItemAmount").value = '0.00';
                document.getElementById("Rate").value = '0.00';
                document.getElementById("Quantity").value = '0.00';

            } else {
                swal.fire("Warning", "Please try again!", "warning");
            }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });
}

function OpenBillByBillPopup(Type) {
    debugger;
    var tblAddTotal = document.getElementById("trnFinGstLedgerTotal").value;
    var PartyLedgerId = document.getElementById("PartyLedgerId").value;
    var URL = "";
    if (Type == 'Create') {
        URL = "/FinanceCommon/OpenBillByBillPopup"
    }
    else if (Type == 'Edit') {
        URL = "/FinanceCommon/OpenBillByBillEditPopup"
    }
    $.ajax({
        url: URL,
        type: "GET",
        data: {},
        success: function (result) {
            $("#MaintainTypeModalContent").html(result);
            $("#MaintainTypeModal").modal("show");
            $("#BillByBillRefTypeId").select2();
            var a = 0;
            if (Type == 'Create') {

                a = document.getElementById("trnFinGstLedgerTotal").value;
                document.getElementById("BillByBillTxAmt").value = parseFloat(a).toFixed(2);
                ClearSelection("BillCrDr", "Cr")
            }
            else if (Type == 'Edit') {
                debugger;
                if (document.getElementById("trnFinGstLedgerTotal").value > document.getElementById("VoucherTxAmtOld").value) {
                    a = document.getElementById("trnFinGstLedgerTotal").value - document.getElementById("VoucherTxAmtOld").value;
                    document.getElementById("BillByBillTxAmt").value = parseFloat(a).toFixed(2);
                    ClearSelection("BillCrDr", "Cr")
                }
                else {
                    a = document.getElementById("VoucherTxAmtOld").value - document.getElementById("trnFinGstLedgerTotal").value;
                    document.getElementById("BillByBillTxAmt").value = parseFloat(a).toFixed(2);
                    ClearSelection("BillCrDr", "Dr")
                }
                GetEditData(2, 1, PartyLedgerId, tblAddTotal);
                //bindBillbyBillDataToTable();
            }

        },
        error: function (xhr, status, error) {
            console.error("Error loading cost center data:", error);
        }
    });
}
function GetEditData(dtMaintaintypeId, dtLedgerRowId, dtLedgerId, dtLedgerAmount) {
    debugger;
    var dtVoucherUniqueNumber = document.getElementById('VoucherUniqNumber').value;
    $.ajax({
        url: "/FinanceCommon/ViewMaintainTypeModalsEdit",
        type: 'POST',
        data: { MaintaintypeId: dtMaintaintypeId, LedgerRowId: dtLedgerRowId, VoucherUniqueNumber: dtVoucherUniqueNumber, LedgerId: dtLedgerId },
        success: function (response) {

            if (response.StatusCode === "Ok") {
                if (parseInt(dtMaintaintypeId) === 2) {
                    debugger;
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
function OpenCostCenterPopup(Type) {
    debugger;
    debugger;
    var URL = "";
    if (Type == 'Create') {
        URL = "/FinanceCommon/OpenCostCenterPopup"
    }
    else if (Type == 'Edit') {
        URL = "/FinanceCommon/OpenCostCenterEditPopup"
    }
    $.ajax({
        url: URL,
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
                    debugger;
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
                        debugger;
                        document.getElementById("BillbyBillRowId").value = '0';
                        $('#MaintainTypeModal').modal('hide');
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
    debugger;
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
                    debugger;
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
        let LedgerRowId = document.getElementById('LedgerRowId').value;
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


//// For edit View
function GetTempLedgerData(VoucherUniqId, View) {
    debugger;
    $.ajax({
        url: "/FinanceCommon/GetTempLedgerRecord",
        type: 'POST',
        data: { VoucherUniqNumber: VoucherUniqId },
        success: function (response) {

            if (response.StatusCode === "Ok") {
                var currentUrl = window.location.href;
                if (currentUrl.includes("/VoucherView")) {
                    bindEditGSTLedgerDataToTable(response.Result, View);
                    $('.PartyLedgerHeadId').attr('disabled', 'disabled');
                    $('.IsPartyDetails').attr('disabled', 'disabled');
                }
                else {

                    bindEditGSTLedgerDataToTable(response.Result, View);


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

function GetTempItemData(VoucherUniqId,View) {

    $.ajax({
        url: "/TrnGoodsPurchaseVoucher/GetTempItemRecord",
        type: 'POST',
        data: { VoucherUniqNumber: VoucherUniqId },
        success: function (response) {

            if (response.StatusCode === "Ok") {
                var currentUrl = window.location.href;
                if (currentUrl.includes("/VoucherView")) {
                    bindEditItemDataToTable(response.Result, View);
                    $('.PartyLedgerHeadId').attr('disabled', 'disabled');
                    $('.IsPartyDetails').attr('disabled', 'disabled');
                }
                else {
                    bindEditItemDataToTable(response.Result, View);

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
function bindEditGSTLedgerDataToTable(data, View) {

    debugger;
    var tbody = '';
    var DrSum = 0.00;
    var CrSum = 0.00;

    var CGST = 0.00;
    var SGST = 0.00;
    var IGST = 0.00;
    var itemTotalwithTaxAmt = document.getElementById('ItemTotalwithTaxAmt').value;
    var voucherTxAmtOld = document.getElementById('VoucherTxAmtOld').value;
    var Roundvalue = document.getElementById('ledgerAmt-3').value;

    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            tbody += '<tr>';
            if (View == "VoucherView") {
                tbody += '<td>' + item.LedgerName + '</td>';

            }
            else if (View == "EditView") {
                tbody += '<td><i class="btn ri-delete-bin-fill dltGSTLedger"  data-ledger-row-id=' + parseInt(item.LedgerRowId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + '></i>' + item.LedgerName + '</td>';
            }
            if (item.TransactionSide === 'Dr') {
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>';
                DrSum += parseFloat(Math.abs(item.TransactionAmount));
                SGST += parseFloat(Math.abs(item.SGSTAmt));
                CGST += parseFloat(Math.abs(item.CGSTAmt));
                IGST += parseFloat(Math.abs(item.IGSTAmt));

                var total = Math.abs(voucherTxAmtOld) - Roundvalue;
                document.getElementById("tblAddTotal").value = total.toFixed(2);
                sumGstAmounts();
            } else {
                tbody += '<td class="RightAlign">' + parseFloat(Math.abs(item.TransactionAmount)).toFixed(2) + '</td>';
                CrSum += parseFloat(Math.abs(item.TransactionAmount)); // Add to DrSum
            }

            tbody += '</tr>';
        }
        // Update GST fields
        document.getElementById('LedgerSGST').value = SGST.toFixed(2);
        document.getElementById('LedgerCGST').value = CGST.toFixed(2);
        document.getElementById('LedgerIGST').value = IGST.toFixed(2);
        document.getElementById('LedgerTotalAmt').value = (DrSum).toFixed(2);
        document.getElementById('LedgerTotalAmtWithTax').value = (SGST + CGST + IGST + DrSum).toFixed(2);

        //if (!isNaN(itemTotalwithTaxAmt)) {
        //    TotalAmt = (SGST + CGST + IGST + DrSum + parseFloat(Math.abs(itemTotalwithTaxAmt))).toFixed(2);
        //}
        //else {
        //    TotalAmt = (SGST + CGST + IGST + DrSum);
        //}

        TotalAmt = parseFloat(Math.abs(document.getElementById('VoucherTxAmtOld').value)).toFixed(2);
        $('#tblAddTotal').val(TotalAmt);
        //$('#trnFinGstLedgerTotal').val(document.getElementById('tblAddTotal').value);
        // sumGstAmounts();

        // Update ledger amount fields
        //document.getElementById('ledgerAmt-0').value = (parseFloat(Math.abs(document.getElementById('ItemIGST').value)) + IGST).toFixed(2); // First row for IGST
        //document.getElementById('ledgerAmt-1').value = (parseFloat(Math.abs(document.getElementById('ItemCGST').value)) + CGST).toFixed(2); // Second row for CGST
        //document.getElementById('ledgerAmt-2').value = (parseFloat(Math.abs(document.getElementById('ItemSGST').value)) + SGST).toFixed(2); // Third row for SGST
        //$('#PartyIGSTAmt').val(document.getElementById('ledgerAmt-0').value);
        //$('#PartyCGSTAmt').val(document.getElementById('ledgerAmt-1').value);
        //$('#PartySGSTAmt').val(document.getElementById('ledgerAmt-2').value);

    }
    else {
        document.getElementById('ledgerAmt-0').value = parseFloat(Math.abs(document.getElementById('ItemIGST').value)).toFixed(2);
        document.getElementById('ledgerAmt-1').value = parseFloat(Math.abs(document.getElementById('ItemCGST').value)).toFixed(2);
        document.getElementById('ledgerAmt-2').value = parseFloat(Math.abs(document.getElementById('ItemSGST').value)).toFixed(2);
        document.getElementById("tblAddTotal").value = parseFloat(Math.abs(document.getElementById('ItemTotalwithTaxAmt').value)).toFixed(2);
    }


    btnAccept = '<button type="button" id="btnAcceptVoucherData" class="btn btn-outline-success w-lg btn-border SaveVoucherData">Accept</button>'


    // Insert the constructed tbody into the table
    $('#tblGSTLedgerBody').html(tbody);
}
function bindEditItemDataToTable(data,View) {

    debugger;
    var tbody = '';
    var DrSum = 0.00;
    var CrSum = 0.00;

    var CGST = 0.00;
    var SGST = 0.00;
    var IGST = 0.00;
    var ItemTotal = 0.00
    var ItemTotalwithTax = 0.00
    var StateCode = document.getElementById("StateCode").value
    var voucherTxAmtOld = document.getElementById('VoucherTxAmtOld').value;
    var Roundvalue = document.getElementById('ledgerAmt-3').value;
    if (data != null) {
        tbody += '<tr class="bg-info-subtle">';
        tbody += '<th>S.NO</th>';
        tbody += '<th>Item Name</th>';
        tbody += '<th>HSN Code</th>';
        tbody += '<th>Quantity</th>';
        tbody += '<th>Rate </th>';
        tbody += '<th>Taxable Amount</th>';
        if (StateCode < 24) {
            tbody += '<th>CGST</th>';
            tbody += '<th>SGST</th>';
        }
        else {
            tbody += '<th>IGST</th>';
        }
        tbody += '<th>Total Amount</th>';
        /* tbody += '<th>Cess Tax</th>';*/
        tbody += '<th>Purchase Ledger</th>';
        tbody += '<th>Discription</th>';
        if (View == "EditView") {
            tbody += '<th>Action</th>';
        }
        tbody += '</tr>';
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            var TotalAmount = 0;
            if (StateCode < 24) {
                TotalAmount = item.Amount + item.SGSTAmt + item.CGSTAmt;

            }
            else {
                TotalAmount = item.Amount + item.IGSTAmt;
            }
            var j = i + 1;
            tbody += '<tr >';
            tbody += '<td>' + j + '</td>';
            tbody += '<td>' + item.ItemName + '</td>';
            tbody += '<td>' + item.HSNCode + '</td>';
            tbody += '<td>' + item.Quantity + '</td>';
            tbody += '<td>' + item.Rate + '</td>';
            tbody += '<td>' + item.Amount + '</td>';
            if (StateCode < 24) {
                tbody += '<td>' + item.CGSTAmt + '(' + item.CGSTPer + ')' + '</td>';
                tbody += '<td>' + item.SGSTAmt + '(' + item.SGSTPer + ')' + '</td>';
            }
            else {
                tbody += '<td>' + item.IGSTAmt + '(' + item.IGSTPer + ')' + '</td>';
            }
            tbody += '<td>' + TotalAmount.toFixed(2) + '</td>';
            /* tbody += '<td>' + item.IGSTAmt + '(' + item.IGSTPer + ')' + '</td>';*/
            tbody += '<td>' + item.PartyLedgerName + '</td>';
            tbody += '<td>' + item.ItemDescription + '</td>';
            if (View == "EditView") {
                tbody += '<td><i class="btn ri-delete-bin-fill dltItem"  data-item-row-id=' + parseInt(item.ItemTxId) + ' data-voucher-uniq-number=' + item.VoucherUniqNumber + '></i></td>';
            }
            tbody += '</tr>';


            SGST += parseFloat(Math.abs(item.SGSTAmt));
            CGST += parseFloat(Math.abs(item.CGSTAmt));
            IGST += parseFloat(Math.abs(item.IGSTAmt));
            ItemTotal += parseFloat(Math.abs(item.Amount));
            ItemTotalwithTax += parseFloat(Math.abs(TotalAmount));

        }
        tbody += '<tr>';
        tbody += '<td></td>';
        tbody += '<td></td>';
        tbody += '<td></td>';
        tbody += '<td></td>';
        tbody += '<td><b>Total</b></td>';
        tbody += '<td><b>' + ItemTotal.toFixed(2) + '</b></td>';
        if (StateCode < 24) {
            tbody += '<td><b>' + CGST.toFixed(2) + '</b></td>';
            tbody += '<td><b>' + SGST.toFixed(2) + '</b></td>';
        }
        else {
            tbody += '<td><b>' + IGST.toFixed(2) + '</b></td>';
        }
        tbody += '<td><b>' + ItemTotalwithTax.toFixed(2) + '</b></td>';
        /* tbody += '<td></td>';*/
        tbody += '<td></td>';
        tbody += '<td></td>';
        if (View == "EditView") {
            tbody += '<td></td>';
        }
        tbody += '</tr>';




        //Update fields
        document.getElementById('ItemSGST').value = SGST.toFixed(2);
        document.getElementById('ItemCGST').value = CGST.toFixed(2);
        document.getElementById('ItemIGST').value = IGST.toFixed(2);
        document.getElementById('ItemTotalAmt').value = ItemTotal.toFixed(2);
        document.getElementById('ItemTotalwithTaxAmt').value = ItemTotalwithTax.toFixed(2);

        //document.getElementById('ledgerAmt-0').value = (parseFloat(Math.abs(document.getElementById('LedgerIGST').value)) + IGST).toFixed(2);
        //document.getElementById('ledgerAmt-1').value = (parseFloat(Math.abs(document.getElementById('LedgerCGST').value)) + CGST).toFixed(2);
        //document.getElementById('ledgerAmt-2').value = (parseFloat(Math.abs(document.getElementById('LedgerSGST').value)) + SGST).toFixed(2);
        var total = Math.abs(voucherTxAmtOld) - Roundvalue;
        document.getElementById("tblAddTotal").value = total.toFixed(2);
        sumGstAmounts();

        //$('#PartyIGSTAmt').val(document.getElementById('ledgerAmt-0').value);
        //$('#PartyCGSTAmt').val(document.getElementById('ledgerAmt-1').value);
        //$('#PartySGSTAmt').val(document.getElementById('ledgerAmt-2').value);


        //document.getElementById("tblAddTotal").value = (parseFloat(Math.abs(document.getElementById('ItemTotalAmt').value)) + (DrSum)).toFixed(2);
    } else {
        // Reset values if no data
        document.getElementById('ledgerAmt-0').value = parseFloat(Math.abs(document.getElementById('LedgerIGST').value)).toFixed(2);
        document.getElementById('ledgerAmt-1').value = parseFloat(Math.abs(document.getElementById('LedgerCGST').value)).toFixed(2);
        document.getElementById('ledgerAmt-2').value = parseFloat(Math.abs(document.getElementById('LedgerSGST').value)).toFixed(2);
        document.getElementById("tblAddTotal").value = parseFloat(Math.abs(document.getElementById('LedgerTotalAmtWithTax').value)).toFixed(2);
    }


    btnAccept = '<button type="button" id="btnAcceptVoucherData" class="btn btn-outline-success w-lg btn-border SaveVoucherData">Accept</button>'


    // Insert the constructed tbody into the table
    $('#tblItemsDetailsBody').html(tbody);
}


///View Goods Purchase Voucher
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

///View Goods Purchase Voucher End

// For Voucher edit right start
function GetVoucherEditStatus() {
    debugger;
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
            $("#btnAddItem").show();
            if (data.Result == "No") {
                $("#btnUpdatePurchaseVoucher").hide();
                $(".SavePurchaseVoucherData").hide();
                $('.GSTAdd').hide();
                $("#btnAddItem").hide();
                swal.fire("Warning", "Goods Purchase Voucher cannot be edited as the allowed edit days have passed.", "warning");
            }

        },
        error: function (xhr, status, error) {
            console.error("Error loading cost center data:", error);
        }
    });
}
// For Voucher edit right End


//----------------------------------------------------End Service Voucher------------------------------//