// Common Drop-down function
function fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    ddlId.innerHTML = '';
    if (showDefVal === '1') {
        const opt = document.createElement('option');
        opt.value = defValue;
        opt.textContent = defText;
        ddlId.appendChild(opt);
    }
    $.ajax({
        type: "POST",
        url: urlWithQuery,
        success: function (response) {
            $.each(response, function (i, v) {
                const option = document.createElement('option');
                if (IsValStr === '1') {
                    option.value = v.StrId;
                }
                else {
                    option.value = v.Id;
                }
                option.textContent = v.Name;
                if (v.Id === selectedValue) {
                    option.selected = true;
                }
                ddlId.appendChild(option);
            });
            // After data is populated, call the callback function
            if (typeof callback === 'function') {
                callback(); // Call the callback function
            }

        },
        failure: function () {
            alert("Error Failed");
        },
        error: function () {
            alert("Error:-" + Error);
        }
    });
}



// get Office Type By OIS Type
function BindOfficeTypeByOIS(ddlId, oisTypeId, selectedValue, defValue, defText, showDefVal, callback) {
    const apiUrl = '/PrlDropDowns/GetOfficeTypesByOIS';
    const urlWithQuery = `${apiUrl}?oIStypeId=${oisTypeId}`;
    fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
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


function SameValueSelectionSelect2Dropdown(_toDropdownId, _fromDropdownId) {

    $(_toDropdownId).select2('destroy')
        .removeClass('form-control select2')
        .addClass('form-select');
    //document.getElementById(_toDropdownId).value = document.getElementById(_fromDropdownId).value;
    $(_toDropdownId).val($(_fromDropdownId).val());

    //$(_toDropdownId).select2()
    //	.removeClass('form-select')
    //	.addClass('form-control js-example-basic-single');
}

//Clear selection of Dropdown and Add Select2 in Dropdown
function ClearSelectionAddSelect2Dropdown(_DropdownId) {
    $(_DropdownId).select2()
        .removeClass('form-select')
        .addClass('form-control select2');

    $(_DropdownId).val(null);
}



//Empty Select2 Dropdown
function emptySelect2Dropdown(dropdownid) {

    if ($(dropdownid).hasClass('select2-hidden-accessible')) {
        $(dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $(dropdownid).empty().html("<option selected='selected' value='0'>Select</option>"); // Add default option
    ;
    $(dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}
function ClearSelection(dropdownid) {

    if ($(dropdownid).hasClass('select2-hidden-accessible')) {
        $(dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $(dropdownid).val("0");
    ;
    $(dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}



// Alphabet Charactes Only
function ValidateUserName(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    // Replace multiple consecutive spaces with a single space
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    // Remove non-English letters and extra spaces
    const sanitizedValue = cleanedValue.replace(/[^A-Za-z0-9@.]+/g, '');
    // Update the textbox value
    textBox.value = sanitizedValue;
}
function ValidateUserNameForLogin(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    // Replace multiple consecutive spaces with a single space
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    // Remove non-English letters and extra spaces
    const sanitizedValue = cleanedValue.replace(/[^A-Za-z0-9 _@.]+/g, '');
    // Update the textbox value
    textBox.value = sanitizedValue;
}


//// AlphabetNumeric Only
//function allowAlphaNumeric(event) {
//    const textBox = event.target;
//    const inputValue = textBox.value;
//    // Replace multiple consecutive spaces with a single space
//    const cleanedValue = inputValue.replace(/\s+/g, ' ');
//    // Remove non-English letters and extra spaces
//    const sanitizedValue = cleanedValue.replace(/[^A-Za-z0-9\s]+/g, '');
//    // Update the textbox value
//    textBox.value = sanitizedValue;
//}

//// Allow AlphabetNumeric Only in PAN format
//function allowPANNo(event) {
//    const textBox = event.target;
//    const inputValue = textBox.value;
//    const cleanedValue = inputValue.replace(/\s+/g, ' ');
//    const sanitizedValue = cleanedValue.replace(/[^A-Za-z0-9]/g, '');
//    textBox.value = sanitizedValue.toUpperCase();
//}

//// Numeric Only
//function allowOnlyNumber(event) {
//    const textBox = event.target;
//    const inputValue = textBox.value;
//    // Replace multiple consecutive spaces with a single space
//    const cleanedValue = inputValue.replace(/\s+/g, ' ');
//    // Remove non-English letters and extra spaces
//    const sanitizedValue = cleanedValue.replace(/[^0-9]+/g, '');
//    // Update the textbox value
//    textBox.value = sanitizedValue;
//}

//// Numeric with Decimal Only
//function allowNumberWithDecimal(event) {
//    const textBox = event.target;
//    const inputValue = textBox.value;
//    // Replace multiple consecutive spaces with a single space
//    const cleanedValue = inputValue.replace(/\s+/g, ' ');
//    // Remove non-English letters and extra spaces
//    const sanitizedValue = cleanedValue.replace(/[^0-9.]+/g, '');
//    // Update the textbox value
//    textBox.value = sanitizedValue;
//}




// Calculate Age

function ageCalculator(birthDateString, displayAge) {

    if (birthDateString != null && birthDateString != "") {

    // Parse the birth date string into a Date object
    const birthDateParts = birthDateString.split("/");
    const birthDate = new Date(
        parseInt(birthDateParts[2], 10), // year
        parseInt(birthDateParts[1], 10) - 1, // month ( subtract 1 because months are 0-based)
        parseInt(birthDateParts[0], 10) // day
    );

    // Get the current date
    const currentDate = new Date();

    // Calculate the age
    let age = currentDate.getFullYear() - birthDate.getFullYear();

    // Adjust the age based on the month and day
    if (currentDate.getMonth() < birthDate.getMonth() ||
        (currentDate.getMonth() === birthDate.getMonth() && currentDate.getDate() < birthDate.getDate())) {
        age--;
    }
        $('#' + displayAge).val(age);
        clearValidation(displayAge);
        //return age;
    }
    else {
        $('#' + displayAge).val('0');

    }
}


// Masked Input Data

    document.addEventListener('DOMContentLoaded', function() {
  var inputFields = document.querySelectorAll('.masked-input');

    inputFields.forEach(function(inputField) {
    var maskLength = inputField.getAttribute('data-mask-length'); // get the mask length from the data attribute
    inputField.addEventListener('input', function() {
      var inputVal = this.value;
    this.value = inputVal; // display all characters initially
    });

    inputField.addEventListener('blur', function() {
      var inputVal = this.value;
    this.value = maskInput(inputVal, maskLength);
    });
  });
});

    function maskInput(inputVal, maskLength) {
  // Hide the first 'maskLength' characters when focus is lost
  var maskedVal = inputVal.substring(0, maskLength).replace(/./g, '*') + inputVal.substring(maskLength);
    return maskedVal;
}

function compareDates(fromDateStr, toDateStr) {
    const fromDateParts = fromDateStr.split('/');
    const toDateParts = toDateStr.split('/');

    const fromDate = new Date(fromDateParts[2], fromDateParts[1] - 1, fromDateParts[0]);
    const toDate = new Date(toDateParts[2], toDateParts[1] - 1, toDateParts[0]);

    if (toDate.getTime() >= fromDate.getTime()) {
        return true; // To date is not past the from date
    } else {
        return false; // To date is past the from date
    }
}


// Function to validate date format
function isValidDate(dateStr) {
    const dateParts = dateStr.split('/');
    if (dateParts.length !== 3) return false; // Should have 3 parts: day, month, year

    const day = parseInt(dateParts[0], 10);
    const month = parseInt(dateParts[1], 10);
    const year = parseInt(dateParts[2], 10);

    if (isNaN(day) || isNaN(month) || isNaN(year)) return false; // Should be numbers

    if (day < 1 || day > 31) return false; // Day should be between 1 and 31
    if (month < 1 || month > 12) return false; // Month should be between 1 and 12

    return true; // Date format is valid
}