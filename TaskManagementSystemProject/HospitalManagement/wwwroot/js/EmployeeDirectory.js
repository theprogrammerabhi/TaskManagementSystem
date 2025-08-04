
//---------------------------------------------- Start Dropdowns Binding Section ----------------------------------
// Bind Sub Caste By Caste
function BindSubCaste(ddlId, CasteId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindSubCaste';
    const urlWithQuery = `${apiUrl}?CasteId=${CasteId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

// Bind Designation
function BindDesignation(ddlId, ClassId, TypeOfPostId, DesignationTypeId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindDesignation';
    const urlWithQuery = `${apiUrl}?ClassId=${ClassId}&TypeOfPostId=${TypeOfPostId}&DesignationTypeId=${DesignationTypeId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

// Bind Designation
function BindDesignationByDesignationType(ddlId, DesignationTypeId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindDesignationByDesignationType';
    const urlWithQuery = `${apiUrl}?DesignationTypeId=${DesignationTypeId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}


function BindSubject(ddlId, DesignationId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindSubject';
    const urlWithQuery = `${apiUrl}?DesignationId=${DesignationId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

// Bind Panel
function BindPanel(ddlId, OISTypeId, DesignationId, SubjectId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindPanel';
    const urlWithQuery = `${apiUrl}?OISTypeId=${OISTypeId}&DesignationId=${DesignationId}&SubjectId=${SubjectId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

// Bind Subject for designation Varg 1 and 2 Condition

function BindSubjectByVargCondition(ddlId, DesignationId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindSubject';
    const urlWithQuery = `${apiUrl}?DesignationId=${DesignationId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
// Bind Panel for designation Varg 1 and 2 Condition
function BindPanelByVargCondition(ddlId, isddlSubjectVisible, DesignationId, SubjectId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindPanelByVargCondition';
    const urlWithQuery = `${apiUrl}?DesignationId=${DesignationId}&SubjectId=${SubjectId}&IsddlSubjectVisible=${isddlSubjectVisible}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

// Bind Block
function BindBlock(ddlId, DistrictId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindBlock';
    const urlWithQuery = `${apiUrl}?DistrictId=${DistrictId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function BindDDOSankul(ddlId, BlockId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindDDOSankul';
    const urlWithQuery = `${apiUrl}?BlockId=${BlockId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function BindSchool(ddlId, SankulId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindSchool';
    const urlWithQuery = `${apiUrl}?SankulId=${SankulId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function BindPostingOfficeByBlock(ddlId, BlockId, OISTypeId, OfficeTypeId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {

    if (OISTypeId === '1' && OfficeTypeId === '0') {

        fnClearSelection('CurrAppOfficeTypeId', '0');
        fnClearDropdown('CurrAppPostingOfficeId', 'Select');
        return;
    }
    const apiUrl = '/EmpDirectoryDropdowns/BindPostingOfficeByBlock';
    const urlWithQuery = `${apiUrl}?BlockId=${BlockId}&OISTypeId=${OISTypeId}&OfficeTypeId=${OfficeTypeId}`;
    fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}


function fnEmployeeBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    ddlId.innerHTML = '';
    const fragment = document.createDocumentFragment();
    if (showDefVal === '1') {
        const opt = document.createElement('option');
        opt.value = defValue;
        opt.textContent = defText;
        fragment.appendChild(opt);
    }
    $.ajax({
        type: "POST",
        url: urlWithQuery,
        success: function (response) {
            $.each(response, function (i, v) {
                const option = document.createElement('option');
                if (IsValStr === '1') {
                    option.value = v.StrId;
                    if (v.StrId === selectedValue) {
                        option.selected = true;
                    }
                }
                else {
                    option.value = v.Id;
                    if (v.Id === selectedValue) {
                        option.selected = true;
                    }
                }
                option.textContent = v.Name;

                fragment.appendChild(option);
            });
            ddlId.appendChild(fragment);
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


//----------------------------------------------End Dropdowns Binding Section  ----------------------------------

//================================================================================================================

//----------------------------------------------Start Common Functions Section  ----------------------------------
function fnClearSelection(dropdownid, defvalue) {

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

function fnClearDropdown(dropdownid, defvalue) {

    if ($('#' + dropdownid).hasClass('select2-hidden-accessible')) {
        $('#' + dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $('#' + dropdownid).empty().html("<option value='0'>" + defvalue + "</option>"); // Add default option
    ;
    $('#' + dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}


// Use fnDisableFields(['ddl1', 'ddl2'], ['textFieldId1', 'textFieldId2']);
function fnDisableFields(dropdownIds, textFieldIds) {
    // Disable dropdown fields
    dropdownIds.forEach(function (id) {
        var dropdown = document.getElementById(id);
        if (dropdown) {
            dropdown.disabled = true; // Disable the dropdown
        }
    });

    // Set text fields to readonly
    textFieldIds.forEach(function (id) {
        var textField = document.getElementById(id);
        if (textField) {
            textField.readOnly = true; // Set the text field to readonly
        }
    });
}

//----------------------------------------------End Common Functions Section----------------------------------

//================================================================================================================

//----------------------------------------------Start Other Operations Section  ----------------------------------

// Critical Illness Change Event
function fnIsCriticalIllnessChange(Val) {
    fnClearSelection('CriticalIllnessTypeId', '0');
    clearValidation("docCriticalIllnessCertificate");
    clearValidation("CriticalIllnessTypeId");
    if (Val === '1') {
        $("#dvCriticalillnessType").removeClass("d-none");
        $("#spnreqdocCriticalIllnessCertificate").removeClass("d-none");
    }
    else {
        $("#dvCriticalillnessType").addClass("d-none");
        $("#spnreqdocCriticalIllnessCertificate").addClass("d-none");

    }

}

//Physically Handicapped Change Event
function fnIsPhysicallyHandicappedChange(Val) {
    fnClearSelection('PhysicallyHandicappedTypeId', '0');
    fnClearSelection('PhysicallyHandicappedPercentageId', '0');
    clearValidation("docHandicappedCertificate");
    clearValidation("PhysicallyHandicappedTypeId");
    clearValidation("PhysicallyHandicappedPercentageId");

    if (Val === '1') {
        $("#dvHandicappedType").removeClass("d-none");
        $("#dvHandicappedPercent").removeClass("d-none");

        $("#spnreqdocHandicappedCertificate").removeClass("d-none");
    }
    else {
        $("#dvHandicappedType").addClass("d-none");
        $("#dvHandicappedPercent").addClass("d-none");
        $("#spnreqdocHandicappedCertificate").addClass("d-none");
    }
}
function fnCurrOISTypeIdChange(val) {
    fnClearSelection('CurrAppDesignationId', '0');
    fnClearSelection('CurrAppSubjectId', '0');
    fnClearDropdown('CurrAppPanelId', 'Select');
    if (val === '3') {
        $("#dvCurrentSubject").removeClass("d-none");
    } else {
        $("#dvCurrentSubject").addClass("d-none");
    }
}

//------------------------------------------------------  Start HO LEVEL VERIFICATION  ------------------------------------------------------
function fnOnOISTypeIdChange(val) {
    fnClearSelection('CurrAppDistrictId', '0');
    fnClearDropdown('CurrAppBlockId', 'Select');
    fnClearDropdown('CurrAppPostingOfficeId', 'Select');
    fnClearSelection('CurrAppOfficeTypeId', '0');
    if (val === '1') {
        $("#dvCurrentOfficeTypeId").removeClass("d-none");
    } else {
        $("#dvCurrentOfficeTypeId").addClass("d-none");
    }

}
function fnOnOfficeTypeIdChange() {
    fnClearSelection('CurrAppDistrictId', '0');
    fnClearDropdown('CurrAppBlockId', 'Select');
    fnClearDropdown('CurrAppPostingOfficeId', 'Select');
}
function fnOnOfficeTypeIdChange() {
    fnClearSelection('CurrAppDistrictId', '0');
    fnClearDropdown('CurrAppBlockId', 'Select');
    fnClearDropdown('CurrAppPostingOfficeId', 'Select');
}
function fnOnDistrictIdChange() {
    fnClearDropdown('CurrAppPostingOfficeId', 'Select');
}

//------------------------------------------------------  End HO LEVEL VERIFICATION  ------------------------------------------------------
function fnIsWorkingDeputationInOtherDeptChange(val) {
    fnClearSelection('WorkingDeputationInOtherDeptID', '0');
    $("#WorkingDeputationInOtherDeptDate").val('');
    if (val === '1') {
        $("#dvDepartmentName").removeClass("d-none");

        $("#dvDepartmentDate").removeClass("d-none");
    } else {
        $("#dvDepartmentName").addClass("d-none");
        $("#dvOtherDepartmentName").addClass("d-none");
        $("#dvDepartmentDate").addClass("d-none");
    }
}

function fnddlWorkingDeputationInOtherDeptChange() {
    if ($('#WorkingDeputationInOtherDeptID option:selected').text() === 'Others') {
        $("#dvOtherDepartmentName").removeClass("d-none");
    } else {
        $("#dvOtherDepartmentName").addClass("d-none");

    }
}



function fnIsActingDesignationChange(val) {
    fnClearSelection('ActingDesignationId', '0');
    $('#ActingDesignationOrderNo').val('');
    $('#ActingDesignationOrderDate').val('');
    clearValidation("ActingDesignationId");
    clearValidation("ActingDesignationOrderNo");
    clearValidation("ActingDesignationOrderDate");
    clearValidation("docUcchPadPrabharOrder");
    var currPostDate = $('#CurrAppPostingOrderDate');

    if (val === '1') {
        $("#dvActingDesignation").removeClass("d-none");
        $("#dvActingDesignationOrderDate").removeClass("d-none");
        $("#dvActingDesignationOrderNo").removeClass("d-none");
        if ($('#ActingOISTypeId').val() === '3') {
            $("#dvActingSubject").removeClass("d-none");
        }
        //$("#dvActingPanel").removeClass("d-none");
        $("#spnreqdocUcchPadPrabharOrder").removeClass("d-none");

        currPostDate.datepicker('destroy');
        currPostDate.prop('readonly', true);
    } else {
        $("#dvActingDesignation").addClass("d-none");
        $("#dvActingDesignationOrderDate").addClass("d-none");
        $("#dvActingDesignationOrderNo").addClass("d-none");
        $("#dvActingSubject").addClass("d-none");
        $("#dvActingPanel").addClass("d-none");
        $("#spnreqdocUcchPadPrabharOrder").addClass("d-none");
        currPostDate.prop('readonly', false);
        currPostDate.datepicker({
            format: 'dd/mm/yyyy',
            autoclose: true, // Add autoclose option
            todayHighlight: true,
            // keyboardNavigation: false, // Disable keyboard navigation
        });
    }
}


function fnClearOnDistrictChange() {

    fnClearSelection('CurrAppBlockId', '0');
    fnClearSelection('CurrAppSankulId', '0');
    fnClearSelection('CurrAppPostingOfficeId', '0');
}
//function fnClearOnBlockChange() {

//    fnClearSelection('CurrAppSankulId', '0');
//    fnClearSelection('CurrAppPostingOfficeId', '0');
//}

function fnClearValidationEmpVerify() {
    clearValidation("FirstName");
    clearValidation("DateOfBirth");
    clearValidation("GenderId");
    clearValidation("CategoryId");
    clearValidation("FatherHusbandName");
    clearValidation("MaritalStatusId");
    clearValidation("CriticalIllnessTypeId");
    clearValidation("PhysicallyHandicappedTypeId");
    clearValidation("PhysicallyHandicappedPercentageId");
    clearValidation("docPresentPostingOrder");
    clearValidation("docHandicappedCertificate");
    clearValidation("docCriticalIllnessCertificate");
    clearValidation("docBirthProofCertificate");
    clearValidation("EmpPANNo");
    clearValidation("MobileNo");
    clearValidation("EmailId");
    clearValidation("FirstAppPostingOrderNo");
    clearValidation("FirstAppPostingOrderDate");
    //clearValidation("FirstAppEmployeeClassId");
    //clearValidation("FirstAppTypeOfPostId");
    clearValidation("FirstAppDesignationTypeId");
    clearValidation("FirstAppDesignationId");
    clearValidation("FirstAppSubjectId");
    //clearValidation("FirstAppPanelId");
    clearValidation("CurrOISTypeId");
    clearValidation("CurrAppDistrictId");
    clearValidation("CurrAppBlockId");
    clearValidation("CurrAppSankulId");
    //clearValidation("CurrAppPostingOfficeId");
    //clearValidation("CurrAppEmployeeClassId");
    clearValidation("CurrAppTypeOfPostId");
    clearValidation("CurrAppDesignationTypeId");
    clearValidation("CurrAppDesignationId");
    clearValidation("CurrAppJoiningDate");
    clearValidation("CurrAppSubjectId");
    //clearValidation("CurrAppPanelId");
    clearValidation("CurrAppPostingOrderNo");
    clearValidation("CurrAppPostingOrderDate");
    clearValidation("ActingDesignationId");
    clearValidation("ActingDesignationOrderNo");
    clearValidation("ActingDesignationOrderDate");
    clearValidation("docUcchPadPrabharOrder");
    clearValidation("WorkingDeputationInOtherDeptID");
}


function fnActingDesignationDateChange() {
    if ($('#IsActingDesignation').val() === '1') {
        var currPostDate = $('#CurrAppPostingOrderDate');
        var ActingDate = $('#ActingDesignationOrderDate');
        currPostDate.val('');
        currPostDate.val(ActingDate.val());
        currPostDate.datepicker('destroy');
        currPostDate.prop('readonly', true);
    } else {
        currPostDate.datepicker({
            format: 'dd/mm/yyyy',
            autoclose: true, // Add autoclose option
            todayHighlight: true,
            // keyboardNavigation: false, // Disable keyboard navigation
        }); currPostDate.prop('readonly', false);
    }
}


function ValidateUploadFile(ths, anchorId) {

    var myfile = null;
    var myfile = ths.files;
    var inputId = ths.id;
    if (myfile[0] != undefined) {
        // Validate file size (2 MB)
        if (myfile[0].size >= 2 * 1024 * 1024) {
            alert("Document Size Should be less than 2MB");
            ths.value = "";
            return;
        }
        if (!(myfile[0].type === "application/pdf")) {
            alert("Only Pdf format Accepted.");
            ths.value = "";
            return;
        }
        var fileURL = URL.createObjectURL(myfile[0]);
        updateAnchorTag(fileURL, anchorId);
    }
    CheckHyperlinkFillOrNot(ths);
}
function updateAnchorTag(fileURL, anchorId) {
    if (anchorId) {
        $('#' + anchorId).attr('href', fileURL);
        $('#' + anchorId).attr('target', '_blank');
        $('#' + anchorId).removeClass('hideanc');
        $('#' + anchorId).removeClass('disabled');
    }
}

function CheckHyperlinkFillOrNot(yup) {
     if (yup.id == "docCriticalIllnessCertificate") {
        if ($("#docCriticalIllnessCertificate").val() != "") {
            if ($("#spndocCriticalIllnessCertificate").text() != "") {
                $("#spndocCriticalIllnessCertificate").hide();
            }
            $("#spndocCriticalIllnessCertificate").text("");
            $("#lnkdocCriticalIllnessCertificate").show();
        } else {
            $("#lnkdocCriticalIllnessCertificate").attr("href", null);
            $('#lnkdocCriticalIllnessCertificate').addClass('hideanc');
        }
    }
    else if (yup.id == "docHandicappedCertificate") {
        if ($("#docHandicappedCertificate").val() != "") {
            if ($("#spndocHandicappedCertificate").text() != "") {
                $("#spndocHandicappedCertificate").hide();
            }
            $("#spndocHandicappedCertificate").text("");
            $("#lnkdocHandicappedCertificate").show();
        } else {
            $("#lnkdocHandicappedCertificate").attr("href", null);
            $('#lnkdocHandicappedCertificate').addClass('hideanc');
        }
    }
    else if (yup.id == "docUcchPadPrabharOrder") {
        if ($("#docUcchPadPrabharOrder").val() != "") {
            if ($("#spndocUcchPadPrabharOrder").text() != "") {
                $("#spndocUcchPadPrabharOrder").hide();
            }
            $("#spndocUcchPadPrabharOrder").text("");
            $("#lnkdocUcchPadPrabharOrder").show();
        } else {
            $("#lnkdocUcchPadPrabharOrder").attr("href", null);
            $('#lnkdocUcchPadPrabharOrder').addClass('hideanc');
        }
     } else if (yup.id == "docBirthProofCertificate") {
             if ($("#docBirthProofCertificate").val() != "") {
                 if ($("#spndocBirthProofCertificate").text() != "") {
                     $("#spndocBirthProofCertificate").hide();
                 } $("#lnkdocBirthProofCertificate").show();
                 $("#spndocBirthProofCertificate").text("");
             }
             else {
                 $("#lnkdocBirthProofCertificate").attr("href", null);
                 $('#lnkdocBirthProofCertificate').addClass('hideanc');
             }
         }

    //else if (yup.id == "docPresentPostingOrder") {
    //    if ($("#docPresentPostingOrder").val() != "") {
    //        if ($("#spndocPresentPostingOrder").text() != "") {
    //            $("#spndocPresentPostingOrder").hide();
    //        }
    //        $("#spndocPresentPostingOrder").text("");
    //        $("#lnkdocPresentPostingOrder").show();
    //    } else {
    //        $("#lnkdocPresentPostingOrder").attr("href", null);
    //        $('#lnkdocPresentPostingOrder').addClass('hideanc');
    //    }
    //}

   
}
function fnCompareDates(CompareFromDate, strCompareFromDateName, CompareToDate, strCompareToDateName, Year) {
    // Function to parse dd/MM/yyyy format
    function parseDate(dateString) {
        const parts = dateString.split('/');
        // Create a new Date object (month is 0-indexed)
        return new Date(parts[2], parts[1] - 1, parts[0]);
    }

    // Parse the CompareFromDate
    const fromDate = parseDate($('#' + CompareFromDate).val());

    // Create the expected CompareToDate that is 'Year' years after CompareFromDate
    const expectedToDate = new Date(fromDate);
    expectedToDate.setFullYear(fromDate.getFullYear() + Year);

    // Parse the CompareToDate
    const toDateParsed = parseDate($('#' + CompareToDate).val());

    // Compare the two dates
    if (toDateParsed >= expectedToDate) {
        return;
    } 
    else {
        swal.fire("Warning",  strCompareToDateName + " should be at least " + Year + " years after the " + strCompareFromDateName , "warning");
        
        $('#' + CompareToDate).val('');
        return;
    }
}


function GetSubjectIsVisible(designationId, ddlType) {
    $.ajax({
        type: "POST",
        url: "/EmployeeVerification/GetSubjectDDLIsVisible",
        data: {
            designationId: designationId,
        },
        success: function (response) {

            // First Appointment
            if (ddlType == "First") { 
                var isddlSubjectVisible = false;
                if (response.sts === "Ok") {
                    $("#dvFirstAppSubject").removeClass("d-none");
                    var isddlSubjectVisible = true;
                    BindSubjectByVargCondition(FirstAppSubjectId, $("#FirstAppDesignationId").val(),'0', '0', 'Select', '1', '0');
                }
                else {
                    $("#dvFirstAppSubject").addClass("d-none");
                }
                //BindPanelByVargCondition(FirstAppPanelId, isddlSubjectVisible, $("#FirstAppDesignationId").val(), $("#FirstAppSubjectId").val(), '0', '0', 'Select', '1', '0');
                $("#IsFirstAppSubjectVisible").val(isddlSubjectVisible);

            }

            // Current Appointment
            else if (ddlType == "Current") {
               var isddlSubjectVisible = false;
                if (response.sts === "Ok") {
                    $("#dvCurrentSubject").removeClass("d-none");
                    isddlSubjectVisible = true;
                    BindSubjectByVargCondition(CurrAppSubjectId, $("#CurrAppDesignationId").val(), '0', '0', 'Select', '1', '0');
                }
                else {
                    $("#dvCurrentSubject").addClass("d-none");
                }
                //BindPanelByVargCondition(CurrAppPanelId, isddlSubjectVisible, $("#CurrAppDesignationId").val(), $("#CurrAppSubjectId").val(), '0', '0', 'Select', '1', '0');
                $("#IsCurrentAppSubjectVisible").val(isddlSubjectVisible);

            }

            // Acting Designation
            else if (ddlType == "Acting") {
                var isddlSubjectVisible = false;
                if (response.sts === "Ok") {
                    $("#dvActingSubject").removeClass("d-none");
                    isddlSubjectVisible = true;
                    BindSubjectByVargCondition(ActingSubjectId, $("#ActingDesignationId").val(), '0', '0', 'Select', '1', '0');
                }
                else {
                    $("#dvActingSubject").addClass("d-none");
                }
                //BindPanelByVargCondition(ActingPanelId, isddlSubjectVisible, $("#ActingDesignationId").val(), $("#ActingSubjectId").val(), '0', '0', 'Select', '1', '0');
                $("#IsActingSubjectVisible").val(isddlSubjectVisible);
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

//----------------------------------------------End Other Operations Section  ----------------------------------
