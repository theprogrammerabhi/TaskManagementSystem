$(document).ready(function () {
    $('.PassingYear').datepicker({
        format: "yyyy",
        viewMode: "years",
        minViewMode: "years",
        todayHighlight: true,
        showButtonPanel: true,
        endDate: "today",
        autoclose: true,
    });
    $("#btnSearchEmpInfo").click(function () {
        var errormsg = "";
        errormsg += validateDropdowns(txtSearchEmpCode) ? "" : "error";
        if (errormsg === "") {
            var EmpCode = $("#txtSearchEmpCode").val();
            $.ajax({
                type: "POST",
                url: "/ApplyCompassion/SearchEmployeeinfo",
                data: { EmpCode: EmpCode, EmpId: 0 },
                success: function (response) {
                    if (response != "NotFound") {
                        FillFormData(response);
                        $("#DivHideShowBtns").show();
                        RefreshGrid();
                    }
                    else {
                        $("#DivPersonalInformation").hide();
                        Swal.fire("Warning", "Record Not Found.", "warning");
                    }
                },
            });
        }
        else { }
    });
    $("#btnAddMember").click(function () {
        Membercount = $("#ddlFamilyMemberCount").val();
        var errormsg = "";
        errormsg += validateDropdowns(txtApplicantName) ? "" : "error";
        errormsg += validateDropdowns(ddlRelationWithPrevEmp) ? "" : "error";
        errormsg += validateDropdowns(ddloccupation) ? "" : "error";
        errormsg += validateDropdowns(ddlApplicantGender) ? "" : "error";
        errormsg += validateDropdowns(txtDateOfBirth) ? "" : "error";
        if (errormsg === "") {
            if (Membercount != "" && Membercount != "0") {
                if (totalMemberCount < Membercount) {
                    var _ApplicantName = $("#txtApplicantName").val();
                    var _RelationWithPrevEmp = $("#ddlRelationWithPrevEmp").val();
                    var _Occupation = $("#ddloccupation :selected").text();
                    let _OccupationId = $("#ddloccupation").val();
                    var _Gender = $("#ddlApplicantGender").val();
                    var _DateOfBirth = $("#txtDateOfBirth").val();
                    var _Age = ($("#txtAge").val() != null) ? $("#txtAge").val() : 0;
                    var datalist = {
                        ApplicantName: _ApplicantName,
                        ApplicantRelationId: _RelationWithPrevEmp,
                        Occupation: _Occupation,
                        GenderId: _Gender,
                        DateOfBirth: _DateOfBirth,
                        FamilyMemberAge: _Age,
                        OccupationId: _OccupationId
                    };
                    $.ajax({
                        url: "/ApplyCompassion/AddFamilyMembers",
                        type: 'POST',
                        data: datalist,
                        success: function (result) {
                            if (result != null) {
                                if (result.Status == "OK") {
                                    ResetMemberFields();
                                    totalMemberCount = result.totalCount;
                                    if (result.totalCount > 0) $("#ddlFamilyMemberCount").prop("disabled", true);
                                    RefreshGrid();
                                }
                                else { Swal.fire("Warning", result.Status, "warning"); }
                            }
                        },
                    });
                } else {
                    Swal.fire("Warning", "चयनित सदस्य संख्या से अधिक विवरण नहीं किया जा सकता|", "warning");
                    ResetMemberFields();
                    clearValidation();
                }
            } else { Swal.fire("Warning", "परिवार के जीवित सदस्यों की संख्या का चयन करें|", "warning"); }
        }
    });
    $("#btnSaveNext").click(function () {
        var vAgeErrorMsg = "";
        var errormsg = "";
        errormsg = CommonValidateFields();
        if (errormsg === "") {
            let Age = "";
            const lstData = GetTblData();//Get Family Member and Count.
            let TRowCount = lstData.TRowCount;
            var temp_Id = (selectedRowsData.length == 0) ? 0 : selectedRowsData[0].TempId;
            _ddlWhichPositionApplied = $("#ddlWhichPositionApplied").val();
            //check Applicant Age before the save Data.
            var vApplicantDob = $("#lblDoB").val();
            if (vApplicantDob != "") {
                var Dobyear = vApplicantDob.split("/");
                let date = new Date();
                var currentyear = date.getFullYear();
                Age = currentyear - Dobyear[2];
            } if (_ddlWhichPositionApplied == "1") {
                if (Age == 0 || Age <= 21) { vAgeErrorMsg = "Age Should be 21 for Teacher."; }
                else { vAgeErrorMsg = ""; }
            }
            else if (_ddlWhichPositionApplied == "2" || _ddlWhichPositionApplied == "3") {
                if (Age == 0 || Age <= 18) { vAgeErrorMsg = "Age Should be 18 for LDC and Peon."; }
                else { vAgeErrorMsg = ""; }
            }
            if (vAgeErrorMsg === "") {
                if (TRowCount == Membercount) {
                    if ($("#lblApplicantName").val() != "") {
                        showSwalConfirmation('Save')
                            .then((result) => {
                                if (result === true) {
                                    var fdata = new FormData();
                                    var _tblData = lstData.mydata;
                                    var _collectedInfo = GetFieldsValues();//Other's fields Data.
                                    fdata.append("CollectedInfo", JSON.stringify(_collectedInfo));
                                    fdata.append("tableData", JSON.stringify(_tblData));
                                    fdata.append("TempId", temp_Id);
                                    $.ajax({
                                        type: "POST",
                                        url: "/ApplyCompassion/SaveAndNext",
                                        data: fdata,
                                        processData: false,
                                        contentType: false,
                                        cache: false,
                                        success: function (response) {
                                            if (response == "OK") {
                                                Swal.fire({
                                                    title: "Success",
                                                    text: "Personal Information Saved Successfully.",
                                                    icon: "success",
                                                    confirmButtonColor: '#3085d6',
                                                    cancelButtonColor: '#d33',
                                                    confirmButtonText: 'Ok',
                                                    allowOutsideClick: false
                                                }).then((result) => {
                                                    if (result.isConfirmed) {
                                                        CallPartialView();

                                                    }
                                                });
                                            } else {
                                                Swal.fire("Warning", response, "warning");
                                            }
                                        },
                                        failure: function () {
                                            //alert();
                                        },
                                        error: function () {
                                            // alert();
                                        }
                                    });
                                }
                            });
                    } else {
                        Swal.fire("Warning", "Please Select Atleast One Family Member.", "warning");
                    }
                } else {
                    Swal.fire("Warning", "Please Enter other Family Member Details.", "warning");
                }
            } else {
                Swal.fire("Warning", vAgeErrorMsg, "warning");
                vAgeErrorMsg = "";
            }
        }
    });
    $("#btnUpdateInfo").click(function () {
        var vAgeErrorMsg = "";
        var errormsg = "";
        errormsg = CommonValidateFields();
        if (errormsg === "") {
            var Age = "";
            const lstData = GetTblData();
            let TRowCount = lstData.TRowCount;
            _ddlWhichPositionApplied = $("#ddlWhichPositionApplied").val();
            //check Applicant Age before the save Data.
            var vApplicantDob = $("#lblDoB").val();
            if (vApplicantDob != "") {
                var Dobyear = vApplicantDob.split("/");
                let date = new Date();
                var currentyear = date.getFullYear();
                Age = currentyear - Dobyear[2];
            } if (_ddlWhichPositionApplied == "1") {
                if (Age == 0 || Age <= 21) { vAgeErrorMsg = "Age Should be 21 for Teacher."; }
                else { vAgeErrorMsg = ""; }
            }
            else if (_ddlWhichPositionApplied == "2" || _ddlWhichPositionApplied == "3") {
                if (Age == 0 || Age <= 18) { vAgeErrorMsg = "Age Should be 18 for LDC and Peon."; }
                else { vAgeErrorMsg = ""; }
            }
            if (vAgeErrorMsg === "") {
                if (TRowCount == Membercount) {
                    showSwalConfirmation('Update')
                        .then((result) => {
                            if (result === true) {
                                var fdata = new FormData();
                                var _collectedInfo = GetFieldsValues();
                                var _tblData = lstData.mydata;
                                fdata.append("CollectedInfo", JSON.stringify(_collectedInfo));
                                fdata.append("tableData", JSON.stringify(_tblData));
                                fdata.append("TempId", selectedRowsData[0].TempId);
                                $.ajax({
                                    type: "POST",
                                    url: "/ApplyCompassion/UpdateApplicantInfo",
                                    data: fdata,
                                    processData: false,
                                    contentType: false,
                                    cache: false,
                                    success: function (response) {
                                        if (response == "Ok") {
                                            Swal.fire({
                                                title: "Success",
                                                text: "Personal Information Updated Successfully.",
                                                icon: "success",
                                                confirmButtonColor: '#3085d6', // Customize button color (optional)
                                                cancelButtonColor: '#d33', // Customize button color (optional)
                                                confirmButtonText: 'Ok',
                                                allowOutsideClick: false
                                            }).then((result) => {
                                                if (result.isConfirmed) {
                                                    CallPartialView();
                                                }
                                            });
                                        }
                                        else {
                                            Swal.fire("Warning", response, "warning");
                                        }
                                    },
                                    failure: function () {
                                        //alert();
                                    },
                                    error: function () {
                                        // alert();
                                    }
                                });
                            }
                        });
                } else {
                    Swal.fire("Warning", "Please Enter other Family Member Details.", "warning");
                }
            } else {
                Swal.fire("Warning", vAgeErrorMsg, "warning");
                vAgeErrorMsg = "";
            }
        }
    });
});
function ResetMemberFields() {
    $("#txtApplicantName").val('');
    $("#txtDateOfBirth").datepicker("setDate", null);
    $("#ddlRelationWithPrevEmp").val("").trigger('change');
    const ddlGender = $("#ddlApplicantGender");
    ddlGender.val("").trigger('change');
    $("#ddloccupation").val("").trigger('change');
}
function ResetApplicantSelectionField() {
    $("#lblApplicantName").val("");
    $("#lblApplicantGender").val("");
    $("#lblDoB").val("");
    $("#lblRelationWithDeadEmp").val("");
    $("#lblOccupation").val("");
}
function fnPrimaryTeacherFieldReset() {
    const ddlDesignation = $("#ddlAppliedDesignation");
    ddlDesignation.val(null).trigger('change');
    const ddlPrimaryExamPass = $("#ddlprimaryExamPasses");
    ddlPrimaryExamPass.val("").trigger('change');
    const ddlApplicantDegree = $("#ddlApplicantDegree");
    ddlApplicantDegree.val(null).trigger('change');
    $("#txtExamPassingYear").datepicker('setDate', null);
}
function ShowHide1() {
    var _dvPrimaryTeacherNote = document.getElementById("Div1");
    var _dvQualificationSts = document.getElementById("DivQualificationStatus");
    var _dvNote = document.getElementById("DivNote");
    var _dvAppliedDesig = $("#ddlAppliedDesignation").val();
    var _dvYear = document.getElementById("Divyear");
    var _dvQualification = document.getElementById("DivQualification");
    // Updated bY Bhanu on 16-jan-25
    _dvQualificationSts.style.display = "none";
    _dvNote.style.display = "none";
    _dvQualification.style.display = "none";
    _dvYear.style.display = "none";
    _dvPrimaryTeacherNote.style.display = "none";
    //Primary teacher
    if (_dvAppliedDesig === "271") {
        _dvPrimaryTeacherNote.style.display = "block";
        _dvQualificationSts.style.display = "block";
    }
    //Lab Technician
    else if (_dvAppliedDesig === "274") {
        _dvNote.style.display = "block";
        _dvQualificationSts.style.display = "block";
    }
}
function ShowHide2() {
    var Div5 = document.getElementById("Divyear");
    var div6 = document.getElementById("DivQualification");
    var Div7 = $("#ddlprimaryExamPasses").val();
    if (Div7 === "1") {
        div6.style.display = "block";
        Div5.style.display = "block";
    }
    else {
        div6.style.display = "none";
        Div5.style.display = "none";
    }
}
function HindiOnly() {
    var charCode = event.keyCode;
    if ((charCode > 64 && charCode < 91) || (charCode > 96 && charCode < 123) || (charCode > 2305 && charCode < 2416) ||
        (charCode > 47 && charCode < 58) || (charCode > 39 && charCode < 48) || charCode == 32)
        return true;
    else
        return false;
}
function NumberOnly() {
    var charCode = event.keyCode;
    if ((charCode > 47 && charCode < 58))
        return true;
    else
        return false;
}
function CalculateAge(input) {
    const dobInput = input.value;
    const dobParts = dobInput.split('/');

    if (dobParts.length === 3) {
        const day = parseInt(dobParts[0], 10);
        const month = parseInt(dobParts[1], 10) - 1;
        const year = parseInt(dobParts[2], 10);

        const dob = new Date(year, month, day);
        const today = new Date();

        let age = today.getFullYear() - dob.getFullYear();
        const monthDiff = today.getMonth() - dob.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
            age--;
        }
        document.getElementById('txtAge').value = age;
    } else {
        document.getElementById('txtAge').value = '';
    }
}
function CommonValidateFields() {
    var errormsg = "";
    let _appliedDesignation = $("#ddlAppliedDesignation").val();
    let _ddlWhichPositionApplied = $("#ddlWhichPositionApplied").val();
    let _ddlApplicantQualificationId = $("#ddlApplicantQualificationId").val();
    errormsg += validateField(txtDateOfDeath) ? "" : "error";
    errormsg += validateField(txtReasonOfDeath) ? "" : "error";
    errormsg += validateField(ddlApplicantQualificationId) ? "" : "error";
    errormsg += validateField(ddlAffidavit) ? "" : "error";
    errormsg += validateField(ddlWhichPositionApplied) ? "" : "error";
    errormsg += validateField(ddlMartialStatus) ? "" : "error";
    errormsg += validateField(ddlFamilyMemberCount) ? "" : "error";
    errormsg += validateField(txtMobileNo) ? "" : "error";
    if (_ddlApplicantQualificationId != "") {
        if (_ddlWhichPositionApplied == "1") {
            errormsg += validateField(ddlAppliedDesignation) ? "" : "error";
            if (_appliedDesignation === "271" || _appliedDesignation === "274") {
                errormsg += validateField(ddlprimaryExamPasses) ? "" : "error";
                errormsg += validateField(ddlApplicantDegree) ? "" : "error";
                errormsg += validateField(txtExamPassingYear) ? "" : "error";
            }
        }
    }
    return errormsg;
}
function GetFieldsValues() {
    let _DateOfDeath = $("#txtDateOfDeath").val();
    let _ReasonOfDeath = $("#txtReasonOfDeath").val();
    let _AliveMembers = $("#ddlFamilyMemberCount").val();
    let _txtMobileNo = $("#txtMobileNo").val();
    let _ddlAffidavit = $("#ddlAffidavit").val();
    let _ddlAppliedDesignation = ($("#ddlAppliedDesignation").val() == "" || $("#ddlAppliedDesignation").val() == null) ? "0" : $("#ddlAppliedDesignation").val();
    let _ddlprimaryExamPasses = ($("#ddlprimaryExamPasses").val() == "" || $("#ddlprimaryExamPasses").val() == null) ? "0" : $("#ddlprimaryExamPasses").val();
    let _txtExamPassingYear = ($("#txtExamPassingYear").val() == "" || $("#txtExamPassingYear").val() == null) ? "0" : $("#txtExamPassingYear").val();
    let _ddlApplicantDegree = ($("#ddlApplicantDegree").val() == "" || $("#ddlApplicantDegree").val() == null) ? "0" : $("#ddlApplicantDegree").val();
    let _hdnPrevEmpId = $("#hdnPrevEmpId").val();
    let _ApplicantMaritialSts = ($("#ddlMartialStatus").val() == "" || $("#ddlMartialStatus").val() == null) ? "0" : $("#ddlMartialStatus").val();
    let _vPrevEmpCode = ($("#txtPrevEmpCode").val() == "" || $("#ddlMartialStatus").val() == null) ? 0 : $("#txtPrevEmpCode").val();
    let _ddlApplicantQualificationId = $("#ddlApplicantQualificationId").val();
    let _ddlWhichPositionApplied = $("#ddlWhichPositionApplied").val();
    let _lastOfficeDistrictId = ($("#hdnDistrictId").val() == "") ? 0 : $("#hdnDistrictId").val();
    let _frwrdRevrtOISCode = ($("#hdnfrwrdrevrtOISCode").val() == "") ? 0 : $("#hdnfrwrdrevrtOISCode").val();
    var CollectedInfo = {
        DateOfDeath: _DateOfDeath,
        ReasonOfDeath: _ReasonOfDeath,
        FamilyMemberCount: _AliveMembers,
        MobileNo: _txtMobileNo,
        ApplicantQualificationId: _ddlApplicantQualificationId,
        Affidavit: _ddlAffidavit,
        WhichPositionApplied: _ddlWhichPositionApplied,
        AppliedDesignationId: _ddlAppliedDesignation,
        PrimaryExamPassesOrNotId: _ddlprimaryExamPasses,
        ExamPassingYear: _txtExamPassingYear,
        ApplicantQualifiedDegreeId: _ddlApplicantDegree,
        PrevEmpId: _hdnPrevEmpId,
        ApplicantMartialStatusId: _ApplicantMaritialSts,
        PrevEmpCode: _vPrevEmpCode,
        DistrictId: _lastOfficeDistrictId,
        FrwrdRevrtOISCode: _frwrdRevrtOISCode
    };
    return CollectedInfo;
}
function GetTblData() {
    let element = document.getElementById("gridContainer");
    let instance = DevExpress.ui.dxDataGrid.getInstance(element);
    var dataSource = instance.getDataSource();
    var mydata = dataSource.items();
    var TRowCount = dataSource.totalCount();
    return { mydata: mydata, TRowCount: TRowCount };
}
function fnAffidavitYesOrno(ths) {
    if (ths == "Yes") {
        $("#divBtnHideShow").show();
    }
    else {
        $("#divBtnHideShow").hide();
    }
}
function SelectApplicant(id) {
    if (selectedRowsData.length > 0) selectedRowsData.length = 0;
    selectedRowsData.push(id);
    ResetApplicantSelectionField();
    $("#lblApplicantName").val(selectedRowsData[0].ApplicantName);
    $("#lblApplicantGender").val(selectedRowsData[0].ApplicantGender);
    $("#lblDoB").val(selectedRowsData[0].DateOfBirth);
    $("#lblRelationWithDeadEmp").val(selectedRowsData[0].RelationWithPrevEmp);
    $("#lblOccupation").val(selectedRowsData[0].Occupation);
}
//Grid Js
function RefreshGrid() {
    let element = document.getElementById("gridContainer");
    let instance = DevExpress.ui.dxDataGrid.getInstance(element);
    instance.refresh();
}
function myCustomDelete(cellElement, cellInfo) {
    debugger;
    var Schoolid = cellElement.row["data"]["TempId"];
    //Swal.fire({
    //    title: "Are you sure?",
    //    text: "Do you want to Delete Record?",
    //    icon: "warning",
    //    showCancelButton: true,
    //    confirmButtonColor: "#3085d6",
    //    cancelButtonColor: "#d33",
    //    confirmButtonText: "Yes"
    //}).then((result) => {
    //    if (result.value == true) {
    showSwalConfirmation('Delete')
        .then((result) => {
            if (result === true) {
                $.ajax({
                    type: "POST",
                    url: "/ApplyCompassion/DeleteRecord",
                    data: {
                        id: Schoolid
                    },
                    success: function (response) {
                        debugger;
                        if (response.StatusMssg == "OK") {
                            Swal.fire("Success", "Record Deleted Successfully.", "success");
                            ResetApplicantSelectionField();
                            RefreshGrid();
                            totalMemberCount = response.tCount;
                            if (response.tCount == 0) $("#ddlFamilyMemberCount").prop("disabled", false);
                        } else {
                            Swal.fire("Warning", "Try Again.", "warning");
                        }
                    },
                    failure: function () {
                        //alert();
                    },
                    error: function () {
                        // alert();
                    }
                });
            }
        });
}
function dataGrid_rowIndex_cellTemplate(element, info) {
    element.html(info.rowIndex + 1);
}
function cellTemplate(container, options) {
    const noBreakSpace = '\u00A0';
    const text = (options.value || []).map((element) => element.Name).join(', ');
    container.text(text || noBreakSpace).attr('title', text);
}