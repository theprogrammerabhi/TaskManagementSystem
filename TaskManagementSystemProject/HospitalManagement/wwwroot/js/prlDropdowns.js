function BindOffice(ot) {

    let Office_IDlist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/PrlDropDowns/BindOffice",
            data: { officeTypeId: ot },
            success: function (response) {
                $.each(response, function (i, v) {
                    Office_IDlist += "<option value=" + v.OfficeId + ">" + v.OfficeNameEng + "</option>";
                });
                $("#OfficeId").html(Office_IDlist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindHead(HeadType) {

    let Headlist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/PrlDropDowns/BindEDHead",
            data: { HeadTypeId: HeadType },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Headlist += "<option value=" + v.EarnDeductionId + ">" + v.EarnDeductionName + "</option>";
                });
                $("#EarnDeductionId").html(Headlist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindOfficeEmp(offId) {

    let Emplist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/PrlDropDowns/BindEmpByoffice",
            data: { officeId: offId },
            success: function (response) {
                $.each(response, function (i, v) {
                    Emplist += "<option value=" + v.EmpId + ">" + v.empFullName + "</option>";
                });
                $("#EmpId").html(Emplist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error.toString());

            }
        });
}
function BindEmpByOfficeAndDesignation(_DesignationId) {
    let _OfficeId = document.getElementById('OfficeId').value;
    let Emplist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/PrlDropDowns/BindEmpByofficeAndDesignation",
            data: { officeId: _OfficeId, DesignationId: _DesignationId },
            success: function (response) {

                $.each(response, function (i, v) {
                    Emplist += "<option value=" + v.EmpId + ">" + v.EmpFirstName + "</option>";
                });
                $("#EmpId").html(Emplist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error.toString());

            }
        });
}

function maxlen(ths) {
    if (ths.value.length > ths.maxLength) {
        ths.value = ths.value.slice(0, ths.maxLength);
    }
}
function getOfficesbyTypeId(value) {
    $("#OfficeId").html("<option value='0'>Select</option>");
    var OfficeList = "";
    fetch('/PrlDropDowns/GetOfficeByTpyeId', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(value),
    })
        .then(response => response.json())
        .then(data => {
            OfficeList = "<option value='0'>Select</option>";
            $.each(data, function (i, v) {
                OfficeList += "<option value=" + v.Id + ">" + v.Name + "</option>";
            });
            $("#OfficeId").html(OfficeList);
        })
        .catch(error => {
            alert('Error:' + error);
        });
}
function getEarnDedbyHeadtypeId(value) {
    $("#EarnDeductionId").html("<option value='0'>Select</option>");
    var OfficeList = "";
    fetch('/PrlDropDowns/GetEarnDedsMonthWise', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(value),
    })
        .then(response => response.json())
        .then(data => {
            OfficeList = "<option value='0'>Select</option>";
            $.each(data, function (i, v) {
                OfficeList += "<option value=" + v.Id + ">" + v.Name + "</option>";
            });
            $("#EarnDeductionId").html(OfficeList);
        })
        .catch(error => {
            alert('Error:' + error);
        });
}

function BindHeadOptionalhead(headval) {
    let Headlistoptional = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/PrlDropDowns/BindHeadOptional",
            data: { HeadTypeId: headval },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Headlistoptional += "<option value=" + v.EarnDeductionId + ">" + v.EarnDeductionName + "</option>";
                });
                $("#EarnDeductionId").html(Headlistoptional);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindDesignation(ot) {
    let Designationlist = "<option value='0'>Select</option>";
    $.ajax(
        {

            type: "POST",
            url: "/PrlDropDowns/BindDesignationByType",
            data: { DesignationTypeId: ot },
            success: function (response) {
                $.each(response, function (i, v) {
                    Designationlist += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
                $("#DesignationId").html(Designationlist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindDesignationbyPostDegiType() {
    let _DesignationTypeId = document.getElementById('DesignationTypeId').value;
    let _TypeOfPostId = document.getElementById('TypeOfPostId').value;
    let Designationlist = "<option value='0'>Select</option>";
    $.ajax(
        {

            type: "POST",
            url: "/PrlDropDowns/BindDesignationbyPostDegiType",
            data: { DesignationTypeId: _DesignationTypeId, TypeOfPostId: _TypeOfPostId },
            success: function (response) {
                $.each(response, function (i, v) {
                    Designationlist += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
                $("#DesignationId").html(Designationlist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindDesignationByOffice() {

    $("#EmpId").html("");
    $("#DesignationId").html("");
    let Emplist = "<option value='0'>Select</option>";
    let Designationlist = "<option value='0'>Select</option>";
    $("#EmpId").html(Emplist);
    $("#DesignationId").html(Designationlist);
    document.getElementById('DesignationTypeId').value = 0;
}

//=========== NEW GET BY OIS =============

// get Office Type
function BindOfficeTypeByOIS(ddlId, oisTypeId, selectedValue, defValue, defText, showDefVal, callback) {
    const apiUrl = '/PrlDropDowns/GetOfficeTypesByOISAndLevelId';
    const urlWithQuery = `${apiUrl}?oIStypeId=${oisTypeId}`;
    fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
}
// get Office
function BindOfficeByOfficeTypeOIS(ddlId, oisTypeId, officeTypeId, selectedValue, defValue, defText, showDefVal, callback, IsStrlVal) {
    const apiUrl = '/PrlDropDowns/GetOfficeByOfficeTypeOIS';
    const urlWithQuery = `${apiUrl}?oIStypeId=${oisTypeId}&OfficetypeId=${officeTypeId}`;
    if (IsStrlVal === '1') {
        IsStrlVal = '1';
    }
    else {
        IsStrlVal = '0';
    }
    return fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsStrlVal, callback);
}


function BindOfficeByOfficeTypeOISAndBlock(ddlId, oisTypeId, officeTypeId, blockId, selectedValue, defValue, defText, showDefVal, callback, IsStrlVal) {
    const apiUrl = '/PrlDropDowns/GetOfficeByOfficeTypeOISAndBlock';
    const urlWithQuery = `${apiUrl}?oIStypeId=${oisTypeId}&OfficetypeId=${officeTypeId}&blockId=${blockId}`;
    if (IsStrlVal === '1') {
        IsStrlVal = '1';
    }
    else {
        IsStrlVal = '0';
    }
    return fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsStrlVal, callback);
}


// get Employee
function BindEmployeeByOfficeOIS(ddlId, OfficeId, selectedValue, defValue, defText, showDefVal, callback) {
    const apiUrl = '/PrlDropDowns/GetEmployeebyoffice';
    const urlWithQuery = `${apiUrl}?OfficeId=${OfficeId}`;
    fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
}
function BindEmployeeByOfficeDesignationOIS(ddlId, officeId, designationId, selectedValue, defValue, defText, showDefVal, callback) {
    const apiUrl = '/PrlDropDowns/GetEmployeebyofficeDesignation';
    const urlWithQuery = `${apiUrl}?OfficeId=${officeId}&DesignationId=${designationId}`;
    fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
}

function BindEmployeeByPost(ddlId, officeId, TypeOfPostId, selectedValue, defValue, defText, showDefVal, callback) {
    debugger
    const apiUrl = '/PrlDropDowns/BindEmployeeByPost';
    const urlWithQuery = `${apiUrl}?OfficeId=${officeId}&TypeOfPostId=${TypeOfPostId}`;
    fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
}


// get Office Type
function BindDesignationByDesiTypePostOIS(ddlId, designationTypeId, typeOfPostId, selectedValue, defValue, defText, showDefVal, callback) {
    const apiUrl = '/PrlDropDowns/BindDesignationByTypeandPostType';
    const urlWithQuery = `${apiUrl}?DesignationTypeId=${designationTypeId}&TypeOfPostId=${typeOfPostId}`;
    fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
}

// Get ED
function GetEarnDedByHeadTypeId(ddlId, headTypeId, earnDedFor, selectedValue, defValue, defText, showDefVal, callback) {
    const apiUrl = '/PrlDropDowns/GetEarnDedByHeadTypeId';
    const urlWithQuery = `${apiUrl}?HeadTypeId=${headTypeId}&EarnDedFor=${earnDedFor}`;
    fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
}
function GetOfficeByOfficetypeIdOfficeCode(ddlId, _OfficeTypeId, _OfficeCode, selectedValue, defValue, defText, showDefVal, callback) {
    debugger;
    const apiUrl = '/PrlDropDowns/GetOfficeBySearch';
    const urlWithQuery = `${apiUrl}?OfficetypeId=${_OfficeTypeId}&OfficeCode=${_OfficeCode}`;
    fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
}

async function GetEarnDedCalById(EarnDeductionId) {
    const apiUrl = '/PrlDropDowns/GetEarnDedCalById';
    const urlWithQuery = `${apiUrl}?earnDeductionId=${EarnDeductionId}`;
    var data = await $.ajax({
        url: urlWithQuery,
        type: 'POST',
        /*data: { OfficeId: officeId, EarnDeductionId: earnDeductionId },*/
    });
    return data;
}

// get Basic Pay By GradeLevel
function BindBasicPayByGradeLevel(ddlId, GradeLevelId, selectedValue, defValue, defText, showDefVal, callback) {
 
    const apiUrl = '/PrlDropDowns/GetBasicPayByGradeLevel';
    const urlWithQuery = `${apiUrl}?GradeLevelId=${GradeLevelId}`;
    fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
}
function BindEmployeeForIncreamet(ddlId, OfficeCode, TypeOfPostId, selectedValue, defValue, defText, showDefVal, callback) {
    const apiUrl = '/Increment/GetEmployeeDetails';
    const urlWithQuery = `${apiUrl}?OfficeCode=${OfficeCode}&TypeOfPostId=${TypeOfPostId}`;
    fnBindDropdownForEmployee(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '1', callback);
}
//function BindCalculation(HId) {

//    let Calculation = "";
//    $.ajax(
//        {
//            type: "POST",
//            url: "/PrlDropDowns/GetHeadCalculation",
//            data: { HeadId: HId },
//            success: function (response) {
//                var IsDA = "";
//                var IsCBR = "";
//                $.each(response, function (i, v) {
//                    Calculation = v.CalculationName;
//                    IsDA = v.Isda;
//                    IsCBR = v.IsCalculatebetweenRange;
//                });
                
//            },
//            failure: function () {
//                alert("Error Failed");
//            },
//            error: function () {
//                alert("Error:-" + Error);

//            }
//        });
//}
// Common Drop-down function
function fnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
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
function fnBindDropdownForEmployee(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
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

                    option.value = v.EmpUniqueId;
                    
                    if (v.EmpUniqueId === selectedValue) {
                        option.selected = true;
                    }
                }
                else {
                    option.value = v.EmpRegId;
                    if (v.EmpRegId === selectedValue) {
                        option.selected = true;
                    }
                }
                option.textContent = v.EmpName;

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