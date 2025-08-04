$(document).ready(function () {

    $('#LedgerNameEng').on('input past', function () {
        let currentValue = $(this).val();

        // Regular expression to allow only English letters and spaces
        let validValue = currentValue.replace(/[^A-Za-z0-9 \[\]_\-\(\)]/g, '');

        // Update the input field with the valid characters only
        $(this).val(validValue);
    });
    $('#AccountNumber').on('input paste cut', function () {
        // Remove all non-alphanumeric characters
        let currentValue = $(this).val();
        let validValue = currentValue.replace(/[^a-zA-Z0-9]/g, '');  // Remove any non-alphanumeric characters

        // Update the input field with only valid characters
        $(this).val(validValue);
    });
    $('#PinCode').on('input paste cut', function () {
        // Allow only numeric characters (0-9)
        let currentValue = $(this).val();
        let validValue = currentValue.replace(/[^0-9]/g, '');  // Remove any non-numeric characters

        // Update the input field with only valid characters
        $(this).val(validValue);
    });
    $('#MobileNumber').on('input paste cut', function () {
        // Allow only numeric characters (0-9)
        let currentValue = $(this).val();
        let validValue = currentValue.replace(/[^0-9]/g, '');  // Remove any non-numeric characters

        // Update the input field with only valid characters
        $(this).val(validValue);
    });
    $('#LedgerCode').on('input paste cut', function () {
        // Allow only numbers and dots
        let currentValue = $(this).val();
        let validValue = currentValue.replace(/[^0-9.]/g, '');  // Remove any non-numeric and non-dot characters

        // Update the input field with only valid characters
        $(this).val(validValue);
    });
    $('#City').on('input paste cut', function () {
        // Allow only alphabetic characters (A-Z, a-z)
        let currentValue = $(this).val();
        let validValue = currentValue.replace(/[^a-zA-Z ]/g, '');  // Remove any non-alphabetic characters

        // Update the input field with only valid characters
        $(this).val(validValue);
    });
    $('#IFSCCode').on('input paste', function () {

        let currentValue = $(this).val().toUpperCase(); // Convert input to uppercase

        // Regular expression for valid IFSC Code characters: 4 alphabets, a zero, and 6 alphanumeric characters
        let validValue = '';

        // Loop through the input and filter out invalid characters
        for (let i = 0; i < currentValue.length; i++) {
            let char = currentValue[i];

            if (i < 4 && char.match(/[A-Z]/)) {  // First four characters must be letters
                validValue += char;
            } else if (i === 4 && char === '0') {  // Fifth character must be '0'
                validValue += char;
            } else if (i > 4 && i < 11 && char.match(/[A-Z0-9]/)) {  // Last six characters can be alphanumeric
                validValue += char;
            }
        }

        // Update the input field with only valid characters
        $(this).val(validValue);
    });

    $('#RegistrationType').on('change', function () {
        
        var value = $(this).val();
        if (value === "Composition" || value === "Regular") {
            document.getElementById("GSTNumber").setAttribute("required", "");
            document.getElementById("PANNumber").setAttribute("required", "");
            $('#PANNumber').closest('.form-group').find('span:contains("*")').show();
            $('#GSTNumber').closest('.form-group').find('span:contains("*")').show();
            document.getElementById("StateId").disabled = true;
        }
        else {
            
            clearValidation("PANNumber");
            clearValidation("GSTNumber");
            document.getElementById("PANNumber").removeAttribute("required");
            document.getElementById("GSTNumber").removeAttribute("required");
            $('#PANNumber').closest('.form-group').find('span:contains("*")').hide();
            $('#GSTNumber').closest('.form-group').find('span:contains("*")').hide();
            document.getElementById("StateId").disabled = false;
        }
    });
    $('#LedgerMaintainTypeId').on('change', function () {

        var selectedValue = $(this).val();
        $("#LedgerMaintainTypeHidden").val(selectedValue);
    });

});
function ClearHsnFieldsInledger() {
    document.getElementById("TaxiblityId").value = '';
    document.getElementById("IntegratedTax").value = '';
    document.getElementById("CentralTax").value = '';
    document.getElementById("StateTax").value = '';




}