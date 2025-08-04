





function InchargeDtlValidate() {
    const fieldsObj = {
        SchoolMgmtGroupId: document.getElementById("SchoolMgmtGroupId"),
        SchoolMgmtGroupDetailId: document.getElementById("SchoolMgmtGroupDetailId"),

        InchargeMobileNo: document.getElementById("InchargeMobileNo"),
        InchargeName: document.getElementById("InchargeName"),
        DesignationId: document.getElementById("DesignationId"),

        spnMandInchargeMobileNo: document.getElementById("spnMandInchargeMobileNo"),
        spnMandInchargeName: document.getElementById("spnMandInchargeName"),
        spnMandDesignationId: document.getElementById("spnMandDesignationId"),
        spnMandInchargeUniqueId: document.getElementById("spnMandInchargeUniqueId")
    }
    hideShowInchargeDtl(fieldsObj);
}
function hideShowInchargeDtl(fieldsObj)
{
    debugger;
    const obj = {};
    obj.StateGov_Mgmt = '1';
    //obj.Tribal_MgmtDtl = '2';
    obj.DepOfEdu_MgmtDtl = '1';
    if (fieldsObj.SchoolMgmtGroupId && fieldsObj.SchoolMgmtGroupDetailId)
    {
        if (fieldsObj.InchargeMobileNo) {fieldsObj.InchargeMobileNo.setAttribute("readonly", "readonly");}
        if (fieldsObj.InchargeName) {fieldsObj.InchargeName.setAttribute("readonly", "readonly");}
        if (fieldsObj.DesignationId) {fieldsObj.DesignationId.setAttribute("disabled", "disabled");}

        
        if (fieldsObj.spnMandInchargeMobileNo) { fieldsObj.spnMandInchargeMobileNo.style.display = 'inline'; }
        if (fieldsObj.spnMandInchargeName) { fieldsObj.spnMandInchargeName.style.display = 'inline'; }
        if (fieldsObj.spnMandDesignationId) { fieldsObj.spnMandDesignationId.style.display = 'inline'; }
        if (fieldsObj.spnMandInchargeUniqueId) { fieldsObj.spnMandInchargeUniqueId.style.display = 'inline'; }
        
       // console.log(fieldsObj.SchoolMgmtGroupId.value,fieldsObj.SchoolMgmtGroupDetailId.value)
        if (fieldsObj.SchoolMgmtGroupId.value !== obj.StateGov_Mgmt || fieldsObj.SchoolMgmtGroupDetailId.value !== obj.DepOfEdu_MgmtDtl) // || fieldsObj.SchoolMgmtGroupDetailId.value === obj.Tribal_MgmtDtl)
        {
            if (fieldsObj.InchargeMobileNo) {fieldsObj.InchargeMobileNo.removeAttribute("readonly");}
            if (fieldsObj.InchargeName) {fieldsObj.InchargeName.removeAttribute("readonly");}
            if (fieldsObj.DesignationId) { fieldsObj.DesignationId.removeAttribute("disabled"); }

           
            if (fieldsObj.spnMandInchargeMobileNo) { fieldsObj.spnMandInchargeMobileNo.style.display = 'none'; }
            if (fieldsObj.spnMandInchargeName) { fieldsObj.spnMandInchargeName.style.display = 'none'; }
            if (fieldsObj.spnMandDesignationId) { fieldsObj.spnMandDesignationId.style.display = 'none'; }
            if (fieldsObj.spnMandInchargeUniqueId) { fieldsObj.spnMandInchargeUniqueId.style.display = 'none'; }
        }
    }
}

function IsUniqeBoardCode(ValidateFor, boardCode, schoolId, callback) {
    const apiUrl = '/SchoolVerificationRequest/IsUniqeBoardCode';
    const urlWithQuery = `${apiUrl}?ValidateFor=${ValidateFor}&boardCode=${boardCode}&schoolId=${schoolId}`;
    $.ajax({
        type: "GET",
        url: urlWithQuery,
        success: function (response) {
            callback(response);
        },
        error: function () {
            alert("Error:-" + Error);
            callback(false);
        }
    });
}


function getDesignation(ddlId, SchoolMgmtGroupId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchoolVerificationRequest/getDesignation';
    const urlWithQuery = `${apiUrl}?SchoolMgmtGroupId=${SchoolMgmtGroupId}`;
    fncBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
function getAssembly(ddlId, ParliamentaryId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/SchoolVerificationRequest/getAssembly';
    const urlWithQuery = `${apiUrl}?ParliamentaryId=${ParliamentaryId}`;
    fncBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

function fncBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    ddlId.innerHTML = '';
    const fragment = document.createDocumentFragment();
    if (showDefVal === '1') {
        const opt = document.createElement('option');
        opt.value = defValue;
        opt.textContent = defText;
        fragment.appendChild(opt);
    }
    $.ajax({
        type: "GET",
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


function clearSelect2Selection(dropdownId) {
    $(dropdownId).val(null).trigger('change');
}
function AddSelect2Dropdown(dropdownid) {

    $(dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}

function remvoeSelect2Dropdown(dropdownid) {

    if ($(dropdownid).hasClass('select2-hidden-accessible')) {
        $(dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }
}

function fnChangemaxLength(id) {
    $("#BankAcntNo").val('');
    if (id === "199") {
        $("#BankAcntNo").attr('maxlength', '11');
    }
    else {
        $("#BankAcntNo").attr('maxlength', '20');
    }
}
function BindBankByIFSCForSchoolEdit(ths, selectedval) {
    /*let banklist = "<option value=''>Select</option>";*/
    let banklist = "";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindBankByIFSC",
        data: { ifscid: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    banklist += "<option " + (selectedval === v.BankId ? "Selected" : "") + " value=" + v.BankId + ">" + v.BankName + "</option>";
                });
            }
            $("#BankID").html(banklist);
            $("#BankId").html(banklist);
            clearValidation("BankID");
            debugger;
            let B_Id = $("#BankId").val();
            fnChangemaxLength(B_Id);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function getemployeedetails() {
    debugger;
    var type = document.getElementById("SchoolMgmtGroupId").value;
    var typeDetail = document.getElementById("SchoolMgmtGroupDetailId").value;
    var id = document.getElementById("InchargeUniqueId").value;
    var districtid = document.getElementById("DistrictId").value;
    $("#InchargeName").val("");
    $("#InchargeEmailId").val("");
    $("#InchargeMobileNo").val("");
    $("#DesignationId").val("").trigger('change');
    $("#HdnDesignationId").val("");

    if (type == "1") {
        if (districtid != "0") {
            if (id != "") {
                $.ajax({
                    type: "POST",
                    url: "/SchoolRegistration/GetEmployeeDetails",
                    data: { DistrictId: districtid, EmpUniqueId: id },
                    success: function (response) {
                        debugger;
                        if (response != null) {
                            if (response.Messg == "OK") {
                                var GetData = response.vData;
                                $("#InchargeName").val(GetData[0].FirstName);
                                $("#InchargeEmailId").val(GetData[0].Email);
                                $("#InchargeMobileNo").val(GetData[0].MobileNo);
                                $("#DesignationId").val(GetData[0].DesignationId).trigger('change');;
                                $("#HdnDesignationId").val(GetData[0].DesignationId);
                            } else {
                                if ($("#spnMandInchargeUniqueId").is(":visible")) {
                                    swal.fire("Warning", response.Messg, "warning");
                                    $("#InchargeUniqueId").val("");
                                    $("#InchargeEmailId").val("");
                                    $("#InchargeMobileNo").val("");
                                    $("#DesignationId").val("").trigger('change');;
                                    $("#HdnDesignationId").val("");
                                }
                            }
                        }
                    }
                });
            }
        } else swal.fire("warning", "Please select district first.", "warning");
    } else {
        // $("#InchargeUniqueId").val("");
        $("#InchargeEmailId").val("");
        $("#InchargeMobileNo").val("");
        $("#DesignationId").val("").trigger('change');;
        $("#HdnDesignationId").val("");
    }
}

function removeMendetoryRecognition(_val) {
    debugger;
    if (_val === "1" || _val === "4") {
        $("#RecognitionValidFrom").datepicker("setDate", null);
        $("#RecognitionValidTo").datepicker("setDate", null);
        $("#RecognitionNo").val("");
        clearValidation('RecognitionNo');
        clearValidation('RecognitionValidFrom');
        clearValidation('RecognitionValidTo');
        document.getElementById('spnMndtyRecognitionNo').style.display = 'none';
        document.getElementById('spnMndtyRecognitionValidFrom').style.display = 'none';
        document.getElementById('spnMndtyRecognitionValidTo').style.display = 'none';
        //Added by Bhanu on 25-09-2024.
        document.getElementById('dvRecognitionNo').style.display = 'none';
        document.getElementById('dvRecognitionToDate').style.display = 'none';
        document.getElementById('dvRecognitionFromDate').style.display = 'none';
    }
    else {
        document.getElementById('spnMndtyRecognitionNo').style.display = 'inline';
        document.getElementById('spnMndtyRecognitionValidFrom').style.display = 'inline';
        document.getElementById('spnMndtyRecognitionValidTo').style.display = 'inline';
        //Added by Bhanu on 25-09-2024.
        document.getElementById('dvRecognitionNo').style.display = 'block';
        document.getElementById('dvRecognitionToDate').style.display = 'block';
        document.getElementById('dvRecognitionFromDate').style.display = 'block';
    }
}
function CheckContactNo() {
    var SchoolContactNo = document.getElementById("SchoolContactNo").value;
    var regex = new RegExp('^\\d{10,}$');
    if (SchoolContactNo != "") {
        if (!regex.test(SchoolContactNo)) {
            swal.fire("Warning", "School Contact No. : " + SchoolContactNo + " length should be 10 digit.", "warning");
            document.getElementById("SchoolContactNo").value = '';
        }

    }

}
function BindJSKByBlock(ths) {
    let jsklist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindJSKByBlockId",
        data: { BlockId: ths },
        success: function (response) {
            debugger;
            if (response != null) {

                $.each(response, function (i, v) {
                    jsklist += "<option value=" + v.JSKId + ">" + v.JskCode + '-' + v.JskNameEng + "</option>";
                });
            }
            else {
                jsklist = "<option value=''>No Record Found</option>";
            }
            $("#JSKId").html(jsklist);
        },
        failure: function () {

        },
        error: function () {

        }
    });
}

function NonEditableFieldSchoolDtl(type, typeDetail) {
    if (type === "1") {

        if (typeDetail != "2") {
            document.getElementById("InchargeMobileNo").setAttribute("readonly", "readonly");
            document.getElementById("InchargeName").setAttribute("readonly", "readonly");
            document.getElementById("DesignationId").setAttribute("disabled", "disabled");
        }
        document.getElementById('SchoolNameHin').setAttribute("readonly", "readonly");//Add By Akash On 18-12-2024 
        document.getElementById('BoardCode').setAttribute("readonly", "readonly");//Add By Akash On 18-12-2024 
        $("#SchoolCategoryId").select2({ disabled: true });//Add By Akash On 18-12-2024 
        $("#SchoolSubCatDetailId").select2({ disabled: true });//Add By Akash On 18-12-2024 
        $("#SchoolMgmtGroupId").select2({ disabled: true });
        $("#SchoolMgmtGroupDetailId").select2({ disabled: true });
    }
    else {
        document.getElementById("SchoolNameHin").removeAttribute("readonly"); //Add By Akash On 18-12-2024 
        document.getElementById("BoardCode").removeAttribute("readonly");//Add By Akash On 18-12-2024 
        $("#SchoolCategoryId").select2({ disabled: false });//Add By Akash On 18-12-2024 
        $("#SchoolSubCatDetailId").select2({ disabled: false });//Add By Akash On 18-12-2024 
        $("#SchoolMgmtGroupId").select2({ disabled: false });
        $("#SchoolMgmtGroupDetailId").select2({ disabled: false });
    }
}