// Get Loaction
//function GetState(ddlId, designationTypeId, typeOfPostId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
//    const apiUrl = '/SchemeDropDown/GetState';
//    SchemefnBindDropdown(ddlId, apiUrl, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
//}

function GetDivison(ddlId, stateId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetDivison';
    const urlWithQuery = `${apiUrl}?stateId=${stateId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function GetDistrict(ddlId, divisonId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {    
    const apiUrl = '/SchemeDropDown/GetDistrict';
    const urlWithQuery = `${apiUrl}?divisonId=${divisonId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function GetBlock(ddlId, districtId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetBlock';
    const urlWithQuery = `${apiUrl}?districtId=${districtId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

function GetBlockbyDistrictString(ddlId, districtId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetBlockbyDistrictString';
    const urlWithQuery = `${apiUrl}?districtId=${districtId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function GetVillage(ddlId, blockId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetVillage';
    const urlWithQuery = `${apiUrl}?blockId=${blockId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function GetHabitation(ddlId, villageId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetHabitation';
    const urlWithQuery = `${apiUrl}?villageId=${villageId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
//=========== Get School Details
function GetSchoolManagementGroupDetail(ddlId, schoolMgmtGroupId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetSchoolManagementGroupDetail';
    const urlWithQuery = `${apiUrl}?schoolMgmtGroupId=${schoolMgmtGroupId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function GetSchoolManagementGroupDetailMultiGroupId(ddlId, schoolMgmtGroupId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetSchoolManagementGroupDetailMultiGroupId';
    const urlWithQuery = `${apiUrl}?schoolMgmtGroupId=${schoolMgmtGroupId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function GetSchoolSubCategoryDetails(ddlId, schoolCategoryId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetSchoolSubCategoryDetails';
    const urlWithQuery = `${apiUrl}?schoolCategoryId=${schoolCategoryId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function GetSubjectByClass(ddlId, classId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetSubjectByClass';
    const urlWithQuery = `${apiUrl}?classId=${classId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function GetStudentResidence(ddlId, isHosteller, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetStudentResidence';
    const urlWithQuery = `${apiUrl}?isHosteller=${isHosteller}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function GetSchemeClass(ddlId, schemeId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchemeDropDown/GetSchemeClass';
    const urlWithQuery = `${apiUrl}?schemeId=${schemeId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
// Get DDOSankul By Block   // Add By Mahaveer
function GetDDOSankul(ddlId, blockId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/DropDowns/GetDDOSankulByBlockId';
    const urlWithQuery = `${apiUrl}?blockId=${blockId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

// Get DDOSankul By Block   // Add By Mahaveer
function GetSchoolByDDOSankul(ddlId, sankulId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/EmpDirectoryDropdowns/BindSchool';
    const urlWithQuery = `${apiUrl}?SankulId=${sankulId}`;
    SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

function SchemefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {    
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