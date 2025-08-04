function displayError(errorMessage, text) {
    var errorElement = '<span id="' + text + 'Error" class="invalid-feedback">' + errorMessage + '</span>';
  //  var siblingLabel = $('#' + text).prev('label');
    //if (errorMessage === "required") {
    //errorMessage = siblingLabel.text();
   
    //}
    $('#' + text).parent().append(errorElement);
    $('#' + text).addClass('is-invalid');
    $('[aria-labelledby="select2-' + text + '-container"]').addClass('is-invalid');
    $('#multiselect-dropdown-' + text).addClass('is-invalid');
  
    //if (errorMessage != "") {
    //    var errorElement = $('#valerrormsg');        
    //    errorElement.text(errorMessage);
    //}
   
   
}
function validateDropdowns(ths) { //validateDropdowns call becouse use multiple pages 
    return validateField(ths);
}
function validateMultiselect(ths) {

    // Check if any option is selected
    if (!ths.value || ths.value.length === 0) {
        var errorMessage = 'Data Required.';
        //if (ths.hasAttribute('data-msg')) {
        //    errorMessage = ths.getAttribute('data-msg');
        //}
        var text = ths.id;
        clearValidation(text);
        displayError(errorMessage, text);
        return false;
    }
    return true;
}
function validateFileUpload(ths) {
    var isNotValid = false;
    if (ths.value === '') {
        isNotValid = true;
    }
    else if (ths.files[0].name === '') {
        isNotValid = true;
    }
    else {
        var fname = ths.files[0].name;
    }
    if (isNotValid) {
        var errorMessage = 'Data Required.';
        //if (ths.hasAttribute('data-msg')) {
        //    errorMessage = ths.getAttribute('data-msg');
        //}
        var text = ths.id;
        clearValidation(text);
        displayError(errorMessage, text);
        return false;
    } else if (ths.hasAttribute('pattern')) {
        var pattern = ths.getAttribute('pattern');
        if (!new RegExp(pattern).test(fname)) {
            var errorMessage = 'Field is invalid.';
            if (ths.hasAttribute('data-pattern-msg')) {
                errorMessage = ths.getAttribute('data-pattern-msg');
            }
            var text = ths.id;
            clearValidation(text);
            displayError(errorMessage, text);
            return false;
        }
    }
    return true;
}
function validateField(ths) {
    let _value = ths.value;
    //alert(_value);
    if (!$(ths).prop('disabled')) {
        if (typeof _value !== "undefined") {
            
            _value = _value.trim();
        }
       
        
    }
    var text = ths.id;
    clearValidation(text);
    //alert(_value);
    if (!_value || _value === '0' || _value === "" || typeof _value === "undefined") {
        var errorMessage = 'Data Required.';
        //if (ths.hasAttribute('data-msg')) {
        //    errorMessage = ths.getAttribute('data-msg');
        //}
       
        displayError(errorMessage, text);
        return false;
    } else if (ths.hasAttribute('pattern')) {
        var pattern = ths.getAttribute('pattern');
        var input = ths.value;
        if (!new RegExp(pattern).test(input)) {
            var errorMessage = 'Invalid Data.';
            if (ths.hasAttribute('data-pattern-msg')) {
                errorMessage = ths.getAttribute('data-pattern-msg');
            }
            //var text = ths.id;
            //clearValidation(text);
            displayError(errorMessage, text);
            return false;
        }
    }
    return true;
}

function validateFieldRegularExp(ths) {
    let _value = ths.value;
    var text = ths.id;
    clearValidation(text);
    if (_value != "" && _value != null) {
        if (ths.hasAttribute('pattern')) {
            var pattern = ths.getAttribute('pattern');
            var input = ths.value;
            if (!new RegExp(pattern).test(input)) {
                var errorMessage = 'Invalid Data.';
                if (ths.hasAttribute('data-pattern-msg')) {
                    errorMessage = ths.getAttribute('data-pattern-msg');
                }
              
                displayError(errorMessage, text);
                return false;
            }
        }
        return true;
    }
    else {
        return true;
    }
}
function clearValidation(elementId) {
    $('#' + elementId + 'Error').remove();
    $('#' + elementId).removeClass('is-invalid');
    $('[aria-labelledby="select2-' + elementId + '-container"]').removeClass('is-invalid');
    $('#multiselect-dropdown-' + elementId).removeClass('is-invalid');
}
$(document).ready(function () {
    // Attach change event handler to the document for dynamically added elements
    $(document).on('click', '.multiselect-dropdown.is-invalid', function () {
        /* $(this).parent().find('.invalid-feedback').remove();*/
        $(this).siblings('.invalid-feedback').remove();
        $(this).removeClass('is-invalid');
        /*$('#' + this.id).removeClass('is-invalid');*/
    });
});
$(document).on('change', '[required]', function () {
    clearValidation(this.id);
});
//$(document).on('blur', '[required]', function () {
//    clearValidation(this.id);
//    validateField(this);
//});
$(document).on('change', '.field-empty', function () {
    clearValidation(this.id);
});
$(document).on('blur', '.field-empty', function () {
    clearValidation(this.id);
    validateFieldRegularExp(this);
});
// other function
function validateNegativevalue(ths) {
    let v = ths.value;
    var text = ths.id;
    clearValidation(ths.id);
    if (parseFloat(v) < 0) {
       
        displayError("", text);
        return false;
    }
    else {
        return true;
    }
}

function show_hide_column(col_no, do_show, tableId) {
    var stl;
    if (do_show) stl = 'block'
    else stl = 'none';

    var tbl = document.getElementById(tableId);
    var rows = tbl.getElementsByTagName('tr');

    for (var row = 0; row < rows.length; row++) {
        var cels = rows[row].getElementsByTagName('td')
        cels[col_no].style.display = stl;
    }
}
function allowNumericAndDecimal(event) {
    const input = event.target;
    const key = event.key;
    const value = input.value;
    // Allow control keys (backspace, delete, arrows, etc.)
    if (event.ctrlKey || event.metaKey || key === 'Backspace' || key === 'Delete' || key === 'ArrowLeft' || key === 'ArrowRight') {
        return true;
    }
    // Allow digits
    if (/\d/.test(key)) {
        // Check if input already contains a decimal point
        const parts = value.split('.');
        if (parts.length === 2 && parts[1].length >= 2) {
            // If already has a decimal point, allow only two decimal places
            event.preventDefault();
            return false;
        }
        return true;
    }
    // Allow one decimal point
    if (key === '.' && !value.includes('.')) {
        return true;
    }
    // Prevent any other input
    event.preventDefault();
    return false;
}



////function displayError(errorMessage, text) {
////    // Customize the error message display based on your needs
////    var errorElement = '<span class="invalid-feedback">' + errorMessage + '</span>'
////    var element = $('#' + text + ''); // Adjust this selector based on your actual form structure
////    element.closest('.form-group').append(errorElement);
////    element.addClass('is-invalid');
////}
//function displayError(errorMessage, text) {
//    // Customize the error message display based on your needs
//    //var errorElement = '<span id="' + text + 'Error" class="Requiredfeedback">' + errorMessage + '</span>';
//    var errorElement = '<span id="' + text + 'Error" class="Requiredfeedback ri-alert-line"></span>';
//    var element = $('#' + text);
//    $('[aria-labelledby="select2-' + text + '-container"]').addClass('is-invalid');
//    $('#'+text).addClass('is-invalid');
//    $('#multiselect-dropdown-' + text).addClass('is-invalid');
//    var nearestSpan = element.closest('.form-group').find('label[for="' + text + '"] + span');
//    $("#lblMsg").text = errorMessage;
//    //nearestSpan.after(errorElement);

//}

//function validateField(ths) {

//    ths.value = ths.value.trim();
//    if (!ths.value || ths.value.trim() === '' || ths.value === '0') {
//        var errorMessage = 'required.';
//        if (ths.hasAttribute('data-msg')) {
//            errorMessage = ths.getAttribute('data-msg');
//        }
//        var text = ths.id;
//        clearValidation(text);
//        displayError(errorMessage, text);
//        return false;
//    } else if (ths.hasAttribute('pattern')) {
//        var pattern = ths.getAttribute('pattern');
//        var input = ths.value;
//        if (!new RegExp(pattern).test(input)) {
//            var errorMessage = 'Field is invalid.';
//            if (ths.hasAttribute('data-pattern-msg')) {
//                errorMessage = ths.getAttribute('data-pattern-msg');
//            }
//            var text = ths.id;
//            clearValidation(text);
//            displayError(errorMessage, text);
//            return false;
//        }
//    }
//    return true;
//}
//function validateDropdowns(ths) {

//    if (ths.value === '' || ths.value === '0') {
//        var errorMessage = ths.getAttribute('data-msg');;
//        var text = ths.id;
//        clearValidation(text)
//        displayError(errorMessage, text);
//        return false;
//    }
//    else {
//        return true;
//    }
//}
//function clearValidation(elementId) {
//    // Clear specified element

//    $('#' + elementId + 'Error').remove();

//    // Remove 'is-invalid' class from the specified element
//    $('#' + elementId).removeClass('is-invalid');
//    $('[aria-labelledby="select2-' + elementId + '-container"]').removeClass('is-invalid');
//    }
//function show_hide_column(col_no, do_show, tableId) {

//    var stl;
//    if (do_show) stl = 'block'
//    else stl = 'none';

//    var tbl = document.getElementById(tableId);
//    var rows = tbl.getElementsByTagName('tr');

//    for (var row = 0; row < rows.length; row++) {
//        var cels = rows[row].getElementsByTagName('td')
//        cels[col_no].style.display = stl;
//    }
//}
//function clearValidations(element) {
//    // Clear validation message for the specified element
//    $('#'+element.id).next('.validation-error').text('');

//    // Remove 'is-invalid' class from the specified element
//    $('#' +element.id).removeClass('is-invalid');
//    console.log(element.id);
//    clearValidation(element.id);
//}
//$(document).on('change', '[required]', function () {
//    clearValidation(this.id);
//   // clearValidations(this);
//});
//function validateNegativevalue(ths) {
//    debugger;
//    let v = ths.value;
//    if (parseFloat(v) < 0) {

//        var text = ths.id;
//        clearValidation(ths.id);
//        displayError("", text);
//        return false;
//    }
//    else {
//        return true;
//    }
//}