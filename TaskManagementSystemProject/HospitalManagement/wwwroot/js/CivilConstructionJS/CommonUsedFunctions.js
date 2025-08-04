// Only For Alphabet Character Input
function AlphaOnly() {
    var keyCode = event.keyCode;
    if ((keyCode > 64 && keyCode < 91) || (keyCode > 96 && keyCode < 123) || (keyCode > 39 && keyCode < 48) || keyCode == 32)

        return true;
    else
        return false;
}

function allowNumericAndDecimalVal(event) {
    const input = event.target;
    const key = event.key;
    const value = input.value;
    const selectionStart = input.selectionStart;
    const selectionEnd = input.selectionEnd;

    // Allow control keys (backspace, delete, arrows, etc.)
    if (event.ctrlKey || event.metaKey || key === 'Backspace' || key === 'Delete' || key === 'ArrowLeft' || key === 'ArrowRight') {
        return true;
    }

    // Allow digits
    if (/\d/.test(key)) {
        // Check if input already contains a decimal point
        const parts = value.split('.');
        if (parts.length === 2) {
            // Allow typing before the decimal point
            if (selectionStart <= value.indexOf('.')) {
                return true;
            }
            // If already has a decimal point, allow only two decimal places
            if (parts[1].length >= 2 && selectionStart > value.indexOf('.')) {
                event.preventDefault();
                return false;
            }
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

function allowNumericAndDecimalOnPaste(event) {
    const input = event.target;

    // Prevent the default paste behavior
    event.preventDefault();

    // Get the pasted text
    const paste = (event.clipboardData || window.clipboardData).getData('text');

    // Validate the pasted text
    if (/^\d*\.?\d{0,2}$/.test(paste)) {
        const value = input.value;
        const selectionStart = input.selectionStart;
        const selectionEnd = input.selectionEnd;

        // Compute the new value after the paste
        const newValue = value.substring(0, selectionStart) + paste + value.substring(selectionEnd);

        // Check if the new value is a valid numeric input with a single decimal point and up to two decimal places
        if (/^\d*\.?\d{0,2}$/.test(newValue) && newValue.length <= 12) {
            // Insert the valid pasted text
            input.value = newValue;

            // Set the cursor position after the pasted text
            input.setSelectionRange(selectionStart + paste.length, selectionStart + paste.length);
        }
    }
}

function allowAlphanumericOnly(event) {
    const char = String.fromCharCode(event.which);

    // Regular expression to match alphanumeric characters, slashes, dash, and underscore
    const regex = /^[a-zA-Z0-9\/\\-_]$/;

    // Test if the character matches the regex
    if (!regex.test(char)) {
        // Prevent the character from being entered
        event.preventDefault();
    }
}

function allowAlphanumericOnPaste(event) {
    const paste = (event.clipboardData || window.clipboardData).getData('text');

    // Regular expression to match characters that are NOT alphanumeric, slashes, dash, or underscore
    const regex = /[^a-zA-Z0-9\/\\-_]/g;

    // Replace non-allowed characters with an empty string
    const sanitized = paste.replace(regex, '');

    // Prevent the default paste action and insert the sanitized value
    event.preventDefault();
    document.execCommand('insertText', false, sanitized);
}

function BindWorkCategory() {
    let workGrp = document.getElementById("ddlProjectGroup").value;

    var WorkCategoryList = "<option value=''>Select</option>";
    var WorkSubCategoryList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/ProjectCreate/BindWorkCategory",
        dataType: "json",
        data: { workGroupID: workGrp },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    WorkCategoryList += "<option value=" + v.WorkCategoryId + ">" + v.WorkCategoryEng + "</option>";
                });
            }
            $("#ddlProjectCategory").html(WorkCategoryList);
            $("#ddlProjectSubCategory").html(WorkSubCategoryList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindWorkSubCategoryMultiSelect() {
    let workGrp = document.getElementById("ddlProjectGroup").value;
    let workCatId = document.getElementById("ddlProjectCategory").value;
    let WorkSubCategoryList = "";
    $.ajax({
        type: "POST",
        url: "/ProjectCreate/BindWorkSubCategoryByWorkGrp_WorkCategory",
        data: { workCategoryId: workCatId, workGroupId: workGrp },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    WorkSubCategoryList += "<option value=" + v.WorkSubCategoryId + ">" + v.WorkSubCategoryEng + "</option>";
                });
            }
            $("#ddlProjectSubCategory").html(WorkSubCategoryList);
            document.getElementById('ddlProjectSubCategory').loadOptions();
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindWorkSubCategory() {
    let workGrp = document.getElementById("ddlProjectGroup").value;
    let workCatId = document.getElementById("ddlProjectCategory").value;

    var WorkSubCategoryList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/ProjectCreate/BindWorkSubCategoryByWorkGrp_WorkCategory",
        dataType: "json",
        data: { workCategoryId: workCatId, workGroupId: workGrp },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    WorkSubCategoryList += "<option value=" + v.WorkSubCategoryId + ">" + v.WorkSubCategoryEng + "</option>";
                });
            }
            $("#ddlProjectSubCategory").html(WorkSubCategoryList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindMileStoneCategory() {
    let value = document.getElementById("ddlDocumentType").value;

    var MileStoneCategoryList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/ProjectCreate/BindMileStoneCategoryByMileStoneTypeId",
        dataType: "json",
        data: { id: value },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    MileStoneCategoryList += "<option value=" + v.MileStoneCategoryId + ">" + v.MileStoneCategoryName + "</option>";
                });
            }
            $("#ddlDocumentTypeDetails").html(MileStoneCategoryList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindDistrictt(ths, selectedval) {
    $("#BlockId").empty();
    $("#ddlProjectLocationOfficeCode").empty();
    let districtList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindDistrict",
        dataType: "json",
        data: { divisionId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    districtList += "<option " + (selectedval === v.DistrictId ? "Selected" : "") + " value=" + v.DistrictId + ">" + v.DistrictNameEng + '- (' + v.DistrictCode + ')' + "</option>";
                });
            }
            $("#DistrictId").html(districtList);
            $("#BlockId").html("<option value=''>Select</option>");
            $("#ddlProjectLocationOfficeCode").html("<option value=''>Select</option>");
            BindBlockk($("#DistrictId").val());
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindBlockk(ths, selectedval) {
    $("#ddlProjectLocationOfficeCode").empty();
    let blocklist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindBlock",
        data: { districtId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    blocklist += "<option " + (selectedval === v.BlockId ? "Selected" : "") + " value=" + v.BlockId + ">" + v.BlockNameEng + '-(' + v.BlockCode + ')' + "</option>";
                });
            }
            $("#ddlProjectLocationOfficeCode").html("<option value=''>Select</option>");
            $("#BlockId").html(blocklist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindOfficeLocation(ths) {
    let officeList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/ProjectCreate/BindOfficeLocation",
        data: { blockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    officeList += "<option value=" + v.Id + ">" + v.OfficeNameEng + "</option>";
                });
            }
            $("#ddlProjectLocationOfficeCode").html(officeList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindOfficeLocationMultiSelect(ths) {
    let officeList = "";
    $.ajax({
        type: "POST",
        url: "/ProjectCreate/BindOfficeLocation",
        data: { blockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    officeList += "<option value=" + v.Id + ">" + v.OfficeNameEng + "</option>";
                });
            }
            $("#ddlProjectLocationOfficeId").html(officeList);
            document.getElementById('ddlProjectLocationOfficeId').loadOptions();
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function allowOnlyEnglish(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    const sanitizedValue = cleanedValue.replace(/[^A-Za-z\s]+/g, '');
    textBox.value = sanitizedValue;
}
function allowOnlyNumbers(event) {
    const textBox = event.target;
    let inputValue = textBox.value;
    inputValue = inputValue.replace(/\s/g, '');
    const sanitizedValue = inputValue.replace(/[^0-9]+/g, '');
    textBox.value = sanitizedValue;
}
function allowOnlyAddress(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    const sanitizedValue = cleanedValue.replace(/[^A-Za-z0-9,.\s]+/g, '');
    textBox.value = sanitizedValue;
}
function allowOnlyUpperCaseLettersAndNumbersNoSpaces(event) {
    const textBox = event.target;
    let inputValue = textBox.value;
    inputValue = inputValue.replace(/\s/g, '');
    const sanitizedValue = inputValue.replace(/[^A-Za-z0-9]+/g, '').toUpperCase();
    textBox.value = sanitizedValue;
}
function allowEmail(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    const validCharactersRegex = /^[a-zA-Z0-9@@.\-_]+$/;
    if (!validCharactersRegex.test(inputValue)) {
        const sanitizedValue = inputValue.replace(/[^a-zA-Z0-9@@.\-_]/g, '');
        textBox.value = sanitizedValue;
    }
}
function validateFileSizeandPreview() {
    debugger
    var fileUpload = document.getElementById("GstinDocumentFile");
    var fileSize = fileUpload.files[0].size;
    //const preview = document.getElementById('Emp_Image');
    const file = fileUpload.files[0];
    const allowedExtensions = /(\.pdf)$/i;

    if (file) {
        if (!allowedExtensions.exec(file.name)) {
            Swal.fire("Warning", "Only PDF files are allowed.", "warning");
            fileUpload.value = '';
            return;
        }
        if (fileSize > 512000) { // 500 KB in bytes
            Swal.fire("Warning", "File size should be less than 500 KB.", "warning");

            fileUpload.value = '';
            return;
        }
        // const reader = new FileReader();
        // reader.onload = function (e) {
        //      preview.src = e.target.result;
        // };
        //  reader.readAsDataURL(file);
    } else {
        // preview.src = '';
    }
}
function validatePinCode(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    if (inputValue.length == 6) {
        return true;
    } else {
        document.getElementById("FirmPinCode").value = "";
        Swal.fire("Warning", "Please Enter Valid Pin Code.", "warning");
        return false;
    }
}
function validateMobileNo(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    const indianMobilePattern = /^[6-9]\d{9}$/;

    if (indianMobilePattern.test(inputValue)) {
        return true;
    } else {
        document.getElementById("ContactPersonNo").value = "";
        Swal.fire("Warning", "Please Enter Valid Contact Number.", "warning");
        return false;
    }
}
function validateBankAccNo(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    if (inputValue.length >= 8 && inputValue.length <= 18) {
        return true;
    } else {
        document.getElementById("BankAccountNo").value = "";
        Swal.fire("Warning", "Please Enter Valid Bank Account Number.", "warning");
        return false;
    }
}
function validateEmailId(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(inputValue)) {
        document.getElementById("FirmMailId").value = "";
        Swal.fire("Warning", "Please Enter  Valid Email ID.", "warning");
        return false;
    } else {
        return true;
    }
}