function DefaultValueSelection(dropdownid, indexValue) {

    if ($('#' + dropdownid).hasClass('select2-hidden-accessible')) {
        $('#' + dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }
    // Get the option at the specified index
    var optionAtIndex = $('#' + dropdownid + ' option').eq(indexValue);

    // Check if the option exists
    if (optionAtIndex.length) {
        // Get the value of the option
        var optionValue = optionAtIndex.val();

        $('#' + dropdownid).val(optionValue);

    } else {
        console.error("No option found at dropdown index: " + indexValue);
    }
    $('#' + dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}
// Clear All Dropdowns Items
function fnClearDropdownItems(dropdownid, defaultValue) {

    if ($('#' + dropdownid).hasClass('select2-hidden-accessible')) {
        $('#' + dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $('#' + dropdownid).empty().html("<option selected='selected' value='0'>"+defaultValue+" </option>"); 
    
    $('#' + dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}

function clearByFilter() {
    DefaultValueSelection('DivisionId', 0);
    DefaultValueSelection('DistrictId', 0);
    DefaultValueSelection('BlockId', 0);
    DefaultValueSelection('OISTypeId', 0);
    DefaultValueSelection('SankulId', 0);
}
function clearFiltersValidations() {
    clearValidation('DivisionId');
    clearValidation('DistrictId');
    clearValidation('BlockId');
    clearValidation('OISTypeId');
    clearValidation('SankulId');
}
