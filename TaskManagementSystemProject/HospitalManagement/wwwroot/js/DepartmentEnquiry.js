function PresentingEmpInfo(ths) {
    $.ajax({
        type: "POST",
        url: "/DepartmentEnquiry/GetEmployeeInfo",
        data: { EmpId: ths },
        success: function (response) {
            if (response != "NotFound") {
                var result = JSON.parse(response);
                if (result != null) {
                    $("#DivPresentingEmpDesig").show();
                    $("#DivPresentingEmpMobile").show();
                    $("#DivPresentingEmpEmail").show();
                    $("#PresentingEmpDesignation").val(result[0].DesignationNameEng);
                    $("#PresentingEmpMobileNo").val(result[0].MobileNo);
                    $("#PresentingEmpEmail").val(result[0].Email);
                }
            } else {
                $("#DivPresentingEmpDesig").hide();
                $("#DivPresentingEmpMobile").hide();
                $("#DivPresentingEmpEmail").hide();
            }
        },
        failure: function () {
        },
        error: function () {
        }
    });
}
function BindOfficetypebyOfficer() {
    debugger;
    var id = $("#ddlOfficetypelevel").val();
    let officetypelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DepartmentEnquiry/BindOfficetype",
        data: { OfficetypelevelId: id },
        success: function (response) {
            if (response != null) {
                debugger;
                $.each(response, function (i, v) {
                    officetypelist += "<option value=" + v.OfficetypeId + ">" + v.OfficetypeNameEng + "</option>";
                });
            }
            else {
                officetypelist = "<option value=''>No Record Found</option>";
            }
            $("#OfficetypeId").html(officetypelist);
        },
    });
}
function EnquiryEmpInfo(ths) {
    $.ajax({
        type: "POST",
        url: "/DepartmentEnquiry/GetEmployeeInfo",
        data: { EmpId: ths },
        success: function (response) {
            if (response != "NotFound") {
                var result = JSON.parse(response);
                if (result != null) {
                    $("#DivEnquiryEmpDesig").show();
                    $("#DivEnquiryEmpMobile").show();
                    $("#DivEnquiryEmpEmail").show();
                    $("#EnquiryEmpDesignation").val(result[0].DesignationNameEng);
                    $("#EnquiryEmpMobileNo").val(result[0].MobileNo);
                    $("#EnquiryEmpEmail").val(result[0].Email);
                }
            }
            else {
                $("#DivEnquiryEmpDesig").hide();
                $("#DivEnquiryEmpMobile").hide();
                $("#DivEnquiryEmpEmail").hide();
            }
        },
        failure: function () {

        },
        error: function () {

        }
    });
}

function DivhideShow(ths) {
    debugger;
    if (ths == "5")//for sankul
    {
        $("#DivDistrict").show();
        $("#DivBlock").show();
        $("#DivSankul").show();
        $("#divOfficeId").hide();
        $("#DivSchool").hide();
    }
    else if (ths == "6" || ths == "7")//for JSK & School.
    {
        $("#DivDistrict").show();
        $("#DivBlock").show();
        $("#DivSankul").show();
        $("#DivSchool").show();
        $("#divOfficeId").hide();
    } else {
        $("#DivDistrict").hide();
        $("#DivBlock").hide();
        $("#DivSankul").hide();
        $("#DivSchool").hide();
        $("#divOfficeId").show();
    }
}

function validateFileType(input) {
    debugger;
    var fileName = $(input).val();
    var extension = fileName.split('.').pop().toLowerCase();
    if (extension !== 'pdf') {
        swal.fire("Sorry", "Only PDF files are allowed.", "warning");
        // Clear the file input
        $(input).val('');
    }
}

function SaveDepartmentEnquiry() {
    debugger;
    var Officetypelevel = $("#ddlOfficetypelevel").val() ? $("#ddlOfficetypelevel").val() : 0;
    var SchoolId = $("#SchoolId").val() ? $("#SchoolId").val() : 0;
    var SchoolCode = $("#SchoolId").val() ? $("#SchoolId option:selected").text() : null;
    var SankulId = $("#SankulId").val() ? $("#SankulId").val() : 0;
    var SankulCode = $("#SankulId").val() ? $("#SankulId option:selected").text() : null;
    var OfficetypeId = ($("#OfficetypeId").val() != null) ? $("#OfficetypeId").val() : 0;
    var OfficetypeCode = ($("#OfficetypeId").val() != null) ? $("#OfficetypeId option:selected").text() : null;
    var OfficeId = ($("#OfficeId").val() != null) ? $("#OfficeId").val() : 0;
    var OfficeCode = ($("#OfficeId").val() != null) ? $("#OfficeId option:selected").text() : null;
    var EmployeeId = ($("#EmployeeId").val() != null) ? $("#EmployeeId").val() : 0;
    var EmployeeCode = ($("#EmployeeId").val() != null) ? $("#EmployeeId option:selected").text() : null;
    var DesignationId = ($("#EmpDesignation").val() != null) ? $("#EmpDesignation").val() : null;
    var EnquiryEmail = ($("#EnquiryEmail").val() != null) ? $("#EnquiryEmail").val() : null;
    var EnquiryTitle = ($("#EnquiryTitle").val() != null) ? $("#EnquiryTitle").val() : null;
    var EnquriyStartDate = ($("#txtEnquriyStartDate").val() != null) ? $("#txtEnquriyStartDate").val() : null;
    var OrderNo = ($("#txtOrderNo").val() != null) ? $("#txtOrderNo").val() : null;
    var OrderDate = ($("#txtOrderDate").val() != null) ? $("#txtOrderDate").val() : null;
    var EnquiryDescription = ($("#txtEnquiryDescription").val() != null) ? $("#txtEnquiryDescription").val() : null;
    var IFileInfo = ($("#IFileInfo").val() != null) ? $("#IFileInfo").val() : null;
    var EnquiryOfficerEmpId = ($("#EnquiryOfficerEmpId").val() != null) ? $("#EnquiryOfficerEmpId").val() : 0;
    var EnquiryOfficerEmpCode = ($("#EnquiryOfficerEmpId").val() != null) ? $("#EnquiryOfficerEmpId option:selected").text() : null;
    var PresentingOfficerEmpId = ($("#PresentingOfficerEmpId").val() != null) ? $("#PresentingOfficerEmpId").val() : 0;
    var PresentingOfficerEmpCode = ($("#PresentingOfficerEmpId").val() != null) ? $("#PresentingOfficerEmpId option:selected").text() : null;
    //var EnquiryDocument = ($("#EnquriyDocument").val() != null) ? $("#EnquriyDocument").val() : null;
    var filterss = [{
        SchoolId: SchoolId,
        SankulCode: SankulCode,
        SankulId: SankulId,
        SchoolCode: SchoolCode,
        OfficetypeId: OfficetypeId,
        OfficetypeCode: OfficetypeCode,
        OfficeId: OfficeId,
        OfficeCode: OfficeCode,
        EmployeeId: EmployeeId,
        EmployeeCode: EmployeeCode,
        DesignationId: DesignationId,
        EnquiryEmail: EnquiryEmail,
        EnquiryTitle: EnquiryTitle,
        EnquriyStartDate: EnquriyStartDate,
        OrderNo: OrderNo,
        OrderDate: OrderDate,
        EnquiryDescription: EnquiryDescription,
        IFileInfo: IFileInfo,
        EnquiryOfficerEmpId: EnquiryOfficerEmpId,
        EnquiryOfficerEmpCode: EnquiryOfficerEmpCode,
        PresentingOfficerEmpId: PresentingOfficerEmpId,
        PresentingOfficerEmpCode: PresentingOfficerEmpCode,
        Officetypelevel: Officetypelevel
        //EnquiryDocument: EnquiryDocument
    }];
    var e = JSON.stringify(filterss);
    $.ajax({
        url: "/DepartmentEnquiry/SaveEmployeeEnquiry",
        datatype: 'json',
        type: 'post',
        data: { filterss: e },
        success: function (response) {
            if (response != null) {
                if (response == "OK") {
                    debugger;
                    swal.fire("Success", "Record Saved Successfully.", "success").then(function (isConfirm) {
                        if (isConfirm.dismiss !== "cancel" && isConfirm.dismiss !== "esc") {
                            debugger;
                            window.location.reload();
                        }
                        else {
                            return false;
                        }
                    });
                    //swal.fire({
                    //    text: "Record Saved Successfully.",
                    //    type: "success",
                    //    //showCancelButton: true,
                    //    confirmButtonColor: "#DD6B55",
                    //    confirmButtonText: "Yes",
                    //    // closeOnConfirm: false
                    //}).then(function (isConfirm) {
                    //    if (isConfirm.dismiss !== "cancel" && isConfirm.dismiss !== "esc") {
                    //        debugger;
                    //        window.location.reload();
                    //    }
                    //    else {
                    //        return false;
                    //    }
                    //});

                } else { swal.fire("Warning", "Try Again!", "warning"); }
            }

        },
        failure: function () {

        },
        error: function () {

        }
    });
}

function BindEnquiryOfficerofficetype() {
    debugger;
    var id = $("#ddlOfficetypelevelEnquiryOfficer").val();
    let officetypelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DepartmentEnquiry/BindOfficetype",
        data: { OfficetypelevelId: id },
        success: function (response) {
            if (response != null) {
                debugger;
                $.each(response, function (i, v) {
                    officetypelist += "<option value=" + v.OfficetypeId + ">" + v.OfficetypeNameEng + "</option>";
                });
            }
            else {
                officetypelist = "<option value=''>No Record Found</option>";
            }
            $("#EnquriyOfficetypeId").html(officetypelist);
        },
    });
}
function BindEmployeeBySchool(ths) {
    debugger;
    let Employeelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DepartmentEnquiry/BindEmployeeBySankul",
        data: { SchoolId: ths },
        success: function (response) {
            if (response != "NotFound") {
                $.each(response, function (i, v) {
                    Employeelist += "<option value=" + v.EmpRegId + ">" + v.EmployeeName + "</option>";
                });
            }
            //else {
            //    Employeelist = "<option value=''>No Record Found</option>";
            //}
            $("#EmployeeId").html(Employeelist);
        },
    });
}
function BindEmployeeEnquiryAndPresentingOfficer(ths) {
    debugger;
    let Employeelist = "<option value=''>Select</option>";
    if ($("#EnquriyOfficeId").val() != null || $("#EnquriyOfficeId").val() != "") {
        var empOfficeId = $("#EnquriyOfficeId").val();
        $.ajax({
            type: "POST",
            url: "/DepartmentEnquiry/BindEmployeebyOfficeId",
            data: { officeId: empOfficeId },
            success: function (response) {
                if (response != "" && response != null) {
                    debugger;
                    $.each(response, function (i, v) {
                        Employeelist += "<option value='" + v.UserID + "'>" + v.UserName + "</option>";
                    });
                }
                $("#EnquiryOfficerEmpId").html(Employeelist);
                $("#PresentingOfficerEmpId").html(Employeelist);
            },
        });
    }
}
function BindOfficeslistforDE(dropdownid, OfficetypeId, DistictId, selectedvalue) {
    /*    let officelist = "<option value=''>Select</option>";*/
    dropdownid.innerHTML = '';
    $.ajax({
        type: "POST",
        url: "/DepartmentEnquiry/BindOfficelist",
        data: { OfficetypeId: OfficetypeId, DistictId: DistictId },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    // officelist += "<option value=" + v.OfficeId + ">" + v.OfficeCode + '-' + v.OfficeNameEng + "</option>";
                    const option = document.createElement('option');
                    option.value = v.OfficeId;
                    option.textContent = v.OfficeNameEng;
                    if (v.OfficeId === selectedvalue) {
                        option.selected = true;
                    }
                    dropdownid.appendChild(option);
                });
            }
            //else {
            //    officelist = "<option value=''>No Record Found</option>";
            //}
            //$("#OfficeId").html(officelist);
        },
        failure: function () {

        },
        error: function () {

        }
    });
}
function BindOfficetypelist(id) {
    debugger;
    let officeslist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DepartmentEnquiry/BindOfficetype",
        data: { OfficetypelevelId: id },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    officeslist += "<option value=" + v.OfficetypeId + ">" + v.OfficetypeNameEng + "</option>";
                });
            }
            else {
                officeslist = "<option value=''>No Record Found</option>";
            }
            $("#OfficetypeId").html(officeslist);
        }
    });
}
function BindOfficesOntype(OfficetypeId, DistictId) {
    debugger;
    let officelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DepartmentEnquiry/BindOfficelist",
        data: { OfficetypeId: OfficetypeId, DistictId: DistictId },
        success: function (response) {
            debugger;
            if (response != null) {
                debugger;
                $.each(response, function (i, v) {
                    officelist += "<option value=" + v.OfficeId + ">" + v.OfficeCode + '-' + v.OfficeNameEng + "</option>";
                });
            }
            else {
                officelist = "<option value=''>No Record Found</option>";
            }
            $("#OfficeId").html(officelist);
        },
        failure: function () {

        },
        error: function () {

        }
    });
}
function BindEmployeeByLoginOffice(ths) {
    let Employeelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DepartmentEnquiry/BindEmployeebyOfficeId",
        data: { officeId: ths },
        success: function (response) {
            if (response != "" && response != null) {
                debugger;
                $.each(response, function (i, v) {
                    Employeelist += "<option value='" + v.UserID + "'>" + v.UserName + "</option>";
                });
            } else {
                Employeelist = "<option value=''>No Record Found</option>";
            }
            $("#EmployeeId").html(Employeelist);
        },
    });

}

