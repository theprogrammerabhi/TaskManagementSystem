$(function () {
    $('#FormCreate').validate({
        errorElement: 'span',
        errorPlacement: function (error, element) {
            error.addClass('invalid-feedback');
            element.closest('.form-group').append(error);
        },
        highlight: function (element, errorClass, validClass) {
            $(element).addClass('is-invalid');
        },
        unhighlight: function (element, errorClass, validClass) {
            $(element).removeClass('is-invalid');
        }

    });
    $('.select2').select2().on('change', function () {
        $(this).valid();  // Trigger validation
    });
});
$(function () {
    $('#FormEdit').validate({
        errorElement: 'span',
        errorPlacement: function (error, element) {
            error.addClass('invalid-feedback');
            element.closest('.form-group').append(error);
        },
        highlight: function (element, errorClass, validClass) {
            $(element).addClass('is-invalid');
        },
        unhighlight: function (element, errorClass, validClass) {
            $(element).removeClass('is-invalid');
        }

    });
    $('.select2').select2().on('change', function () {
        $(this).valid();  // Trigger validation
    });
});



// Validations
$('.Amount').keypress(function (evt) {
    evt = (evt) ? evt : window.event;
    var charCode = (evt.which) ? evt.which : evt.keyCode;

    if (charCode > 31 && (charCode < 48 || charCode > 57) && charCode != 46) {
        // alert("Please enter only Numbers.");
        return false;
    }
});
$('.Amount').on('paste', function (evt) {
    var clipboardData = evt.originalEvent.clipboardData || window.clipboardData;
    var pastedData = clipboardData.getData('Text');

    // Allow only numeric input with a single decimal point
    if (!/^\d*\.?\d*$/.test(pastedData)) {
        evt.preventDefault(); // Stop the paste if it doesn't match the pattern
    }

    // Prevent multiple decimal points in the pasted value
    if (pastedData.indexOf('.') != -1 && $(this).val().indexOf('.') != -1) {
        evt.preventDefault();
    }
});
$('.NameNumOnly').keypress(function (e) {   //.:46, >:62, , :44, #:35
    if (!e) e = window.event;
    if (e.charCode) {
        // alert(e.charCode);
        if ((e.charCode < 48 || (e.charCode > 57 && e.charCode < 65) || (e.charCode > 90 && e.charCode < 97) || e.charCode > 122) && e.charCode != 32 && e.charCode != 95 && e.charCode != 45) {
            if (e.preventDefault) e.preventDefault();
        }

    }
});

// Bind Date in Input Fields
function BindCustomDate(strFieldId, strdate) {
    let currentDate = strdate;    
    let day = currentDate.getDate().toString().padStart(2, '0');    
    let month = (currentDate.getMonth() + 1).toString().padStart(2, '0');    
    let year = currentDate.getFullYear();

    let formattedDate = `${day}/${month}/${year}`;
    document.getElementById(strFieldId).value = formattedDate;
}

// Select Intial Value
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

// Select Intial Value
function SelectCustomValue(dropdownid, strValue) {

    if ($('#' + dropdownid).hasClass('select2-hidden-accessible')) {
        $('#' + dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $('#' + dropdownid).val(strValue);
    ;
    $('#' + dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}

//Add Validations In Field
function ValidateField(fieldId, fieldName, fieldInputData, strRegex) {
    var _regex = new RegExp(strRegex);

    if (!_regex.test(fieldInputData)) {
        swal.fire("Warning", fieldName + " : " + fieldInputData + " is invalid.", "warning");
        document.getElementById(fieldId).value = "";
    }
}
// CHECK  Email ID ISVALID
function validateEmailId(fieldId, fieldName, fieldInputData) {
    var regex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
    if (!regex.test(fieldInputData)) {
        swal.fire("Warning", fieldName + " : " + fieldInputData + " is invalid.", "warning");
        document.getElementById(fieldId).value = "";
    }
}
// Allow Data in Fields
function AllowData(event, _strAllowCharacterSet) {
    const textBox = event.target;
    const inputValue = textBox.value;
    // Replace multiple consecutive spaces with a single space
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    // Remove non-English letters and extra spaces
    //const sanitizedValue = cleanedValue.replace(/[^"+_strAllowCharacterSet+"]+/g, '');
    const sanitizedValue = cleanedValue.replace(new RegExp('[^' + _strAllowCharacterSet + ']+', 'g'), '');
    // Update the textbox value
    textBox.value = sanitizedValue;
}
var invalidChars = /[<>?;"{}\\#$^~`]/g;
function sanitizeInput(input) {
    return input.replace(invalidChars, ''); // Remove invalid characters
}
$('.sanitize-input').on('input', function () {
    var sanitizedValue = sanitizeInput($(this).val());
    $(this).val(sanitizedValue);
});
$('.sanitize-input').on('paste', function (evt) {
    var clipboardData = evt.originalEvent.clipboardData || window.clipboardData;
    var pastedData = clipboardData.getData('Text');

    var sanitizedData = sanitizeInput(pastedData);
    if (sanitizedData !== pastedData) {
        evt.preventDefault(); // Prevent default paste action
        $(this).val($(this).val() + sanitizedData); // Insert sanitized content
    }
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

    // Check the final validity once the input is complete
    if (validValue.length === 15 && gstRegex.test(validValue)) {
        $('#gstValidationMessage').html('');  // Clear the message if valid
    } else if (validValue.length === 15) {
        $('#gstValidationMessage').html('Invalid GST Number');  // Show error if format is wrong
    } else {
        $('#gstValidationMessage').html('');  // Clear message while typing
    }
});
$('.txtAmt').on('input paste cut', function () {

    var value = $(this).val();

    // Regular expression to allow numbers with up to two decimal places
    var valid = /^\d+(\.\d{0,2})?$/.test(value);

    if (!valid) {
        // If the input is not valid, remove the invalid character
        $(this).val(value.slice(0, -1));
    }
});