// Added by Abhijeet
function BindDivisions(ths) {
    $("#DistrictId").html('');
    $("#BlockId").html('');
    $("#PaymentAuthority_DDOorSankulCode").html('');

    var divisonsList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindDivision",
        dataType: "json",
        data: { stateId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        divisonsList += "<option value=" + v.DivisionId + ">" + v.DivisionNameEng + '- (' + v.DivisionCode + ')' + "</option>";
                    }

                });
            }
            $("#DivisionId").html(divisonsList);
            $("#DistrictId").html("<option value=''>Select</option>");
            $("#BlockId").html("<option value=''>Select</option>");
            $("#GramPanchayatId").html("<option value=''>Select</option>");
            $("#VillageId").html("<option value=''>Select</option>");
            $("#PaymentAuthority_DDOorSankulCode").html("<option value=''>Select</option>");
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

// Added by Abhijeet
function BindEmployeebyDesignationTypeId(ths) {
    $("#EmployeeId").empty();
    var officetype = $('#OfficeTypeId').val();
    let employeeList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindEmployeebyDesignationTypeId",
        dataType: "json",
        data: { postId: ths, officeTypeId: officetype },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    employeeList += "<option value=" + v.UserID + ">" + v.UserName + '-(' + v.UserID + ")</option>";
                });
            }
            // $("#MstEmployeeRegistration_FirstAppDesignationId").html(designationList);
            $("#EmployeeId").html(employeeList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
// Added by Abhijeet
function BindSankulbyBlockId(ths) {
    $("#SankulId").empty();
    let sankulList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindSankulbyBlock",
        dataType: "json",
        data: { blockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    sankulList += "<option value=" + v.UserID + ">" + v.UserID + '-' + v.UserName + "</option>";
                });
            }
            $("#SankulId").html(sankulList);

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}


// Add By Mahaveer  BindPaymentAuthority_DDOorSankulCodeByBlock
//Edit By Bhanu on 10-09-2024.
function BindPaymentAuthority_DDOorSankulCodeByBlock(ths) {
    $("#PaymentAuthority_DDOorSankulCode").empty();
    let sankulList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        /*url: "/SchoolRegistration/BindSankulByBlock",*/
        url: "/DropDowns/BindDDOPaymentCode",
        dataType: "json",
        data: { blockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    sankulList += "<option value=" + v.OfficeId + ">" + v.OfficeNameEng + "</option>";
                });
            }
            $("#PaymentAuthority_DDOorSankulCode").html(sankulList);

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
// Add by Mahaveer 
function BindSankulForUnmappingbyBlockId(ths) {
    clearValidation("BlockId");
    $("#SankulId").empty();
    let sankulList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/SankulUnmerge/BindSankulForUnmappingbyBlock",
        dataType: "json",
        data: { blockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    sankulList += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
            }
            $("#SankulId").html(sankulList);

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

// Add by Mahaveer 
function BindSankulForUnmappingVerificationByBlock(ths) {
    $("#SankulId").empty();
    let sankulList = "<option value=''>All</option>";
    $.ajax({
        type: "POST",
        url: "/SankulUnmerge/BindSankulForUnmappingVerificationByBlock",
        dataType: "json",
        data: { blockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    sankulList += "<option value=" + v.Id + ">" + v.Id + '-' + v.Name + "</option>";
                });
            }
            $("#SankulId").html(sankulList);

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}



// Added by Abhijeet

function BindEmployeebyOfficeId(ths) {
    $("#EmployeeId").empty();
    let employeeList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindEmployeebyOfficeId",
        dataType: "json",
        data: { officeid: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    employeeList += "<option value=" + v.UserID + ">" + v.UserName + "</option>";
                });
            }
            $("#EmployeeId").html(employeeList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

// Added by Abhijeet

function BindDivisionbyStateId(ths, type) {
    if (type == 'Present') {
        $("#MstEmployeeRegistration_PrDivision").empty();
        let divisionList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindDivision",
            dataType: "json",
            data: { stateId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        divisionList += "<option value=" + v.DivisionId + ">" + v.DivisionId + '-' + v.DivisionNameEng + "</option>";
                    });
                }
                $("#MstEmployeeRegistration_PrDivision").html(divisionList);
            },
            failure: function () {
                //alert();
            },
            error: function () {
                //alert();
            }
        });
    }
    else {
        $("#MstEmployeeRegistration_PeDivision").empty();
        let divisionList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindDivision",
            dataType: "json",
            data: { stateId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        divisionList += "<option value=" + v.DivisionId + ">" + v.DivisionId + '-' + v.DivisionNameEng + "</option>";
                    });
                }
                $("#MstEmployeeRegistration_PeDivision").html(divisionList);
            },
            failure: function () {
                //alert();
            },
            error: function () {
                //alert();
            }
        });
    }
}
// Added by Abhijeet
function BindDesignationByDesignationTypeId(ths) {
    // $("#MstEmployeeRegistration_FirstAppDesignationId").empty();
    $("#FirstAppDesignationId").empty();
    let designationList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetDesignationByDesignationId",
        dataType: "json",
        data: { DesignationTypeId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    designationList += "<option value=" + v.DesignationId + ">" + v.DesignationNameEng + '-(' + v.DesignationCode + ")" + "</option>";
                });
            }
            // $("#MstEmployeeRegistration_FirstAppDesignationId").html(designationList);
            $("#FirstAppDesignationId").html(designationList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
// Added by Abhijeet
function BindPostbyDesignationId(ths) {
    //;
    //$("#MstEmployeeRegistration_TypeOfPostId").empty();
    $("#TypeOfPostId").empty();
    let PostList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetPostByDesignationId",
        dataType: "json",
        data: { DesignationId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    PostList += "<option value=" + v.TypeOfPostId + ">" + v.TypeOfPostId + '-' + v.PostNameEng + "</option>";
                });
            }
            // $("#MstEmployeeRegistration_TypeOfPostId").html(PostList);
            $("#TypeOfPostId").html(PostList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
// Added by Abhijeet
function BindDesignationByDesignationTypeIdCur(ths) {
    $("#CurFirstAppDesignationId").empty();
    let designationList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetDesignationByDesignationId",
        dataType: "json",
        data: { DesignationTypeId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    designationList += "<option value=" + v.DesignationId + ">" + v.DesignationId + '-' + v.DesignationNameEng + "</option>";
                });
            }
            $("#CurFirstAppDesignationId").html(designationList);
            //  $("#TypeOfPostId").html("<option value=''>Select</option>");
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
// Added by Abhijeet
function BindPostbyDesignationIdCur(ths) {
    //;
    $("#CurTypeOfPostId").empty();
    let PostList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetPostByDesignationId",
        dataType: "json",
        data: { DesignationId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    PostList += "<option value=" + v.TypeOfPostId + ">" + v.TypeOfPostId + '-' + v.PostNameEng + "</option>";
                });
            }
            $("#CurTypeOfPostId").html(PostList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
//function BindPostbyDesignationIdCur(ths) {
//    ;
//    $("#CurTypeOfPostId").empty();
//    let PostList = "<option value=''>Select</option>";
//    $.ajax({
//        type: "POST",
//        url: "/DropDowns/GetPostByDesignationId",
//        dataType: "json",
//        data: { DesignationId: ths },
//        success: function (response) {
//            if (response != null) {
//                $.each(response, function (i, v) {
//                    PostList += "<option value=" + v.TypeOfPostId + ">" + v.TypeOfPostId + '-' + v.PostNameEng + "</option>";
//                });
//            }
//            $("#CurTypeOfPostId").html(PostList);
//        },
//        failure: function () {
//            //alert();
//        },
//        error: function () {
//            //alert();
//        }
//    });
//}
function BindDistrictWithSessionvale(ths, districtId) {
    let districtList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindDistrict",
        dataType: "json",
        data: { divisionId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    districtList += "<option " + (districtId === v.DistrictId ? "selected" : "") + " value=" + v.DistrictId + ">" + v.DistrictNameEng + '- (' + v.DistrictCode + ')' + "</option>";
                });
            }
            $("#DistrictId").html(districtList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}



// Added by Abhijeet
function BindDistrict(ths, selectedval) {
    debugger;
    $("#BlockId").html('');
    $("#PaymentAuthority_DDOorSankulCode").html('');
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
            $("#VillageId").html("<option value=''>Select</option>");
            $("#JSKId").html("<option value=''>Select</option>");
            $("#SankulId").html("<option value=''>Select</option>");
            $("#PaymentAuthority_DDOorSankulCode").html("<option value=''>Select</option>");

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindApproverfromDepartmentType(ths) {
    $("#UserId").empty();
    let userList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetEmplistbyDepartment",
        dataType: "json",
        data: { departmentId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    /*userList += "<option value=" + v.UserID + ">" + v.UserID + '-' + v.UserName + "</option>";*/

                    userList += "<option value=" + v.UserID + ">" + v.UserName + '- (' + v.UserID + ')' + "</option>";
                });
            }
            $("#UserId").html(userList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
//Added by Abhijeet
function BindDistrictbyDivisionId(ths, type) {
    if (type == 'Present') {
        $("#MstEmployeeRegistration_PrDistrict").empty();
        $("#BlockId").html('');
        $("#PaymentAuthority_DDOorSankulCode").html('');
        let districtList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindDistrict",
            dataType: "json",
            data: { divisionId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        /* districtList += "<option value=" + v.DistrictId + ">" + v.DistrictId + '-' + v.DistrictNameEng + "</option>";*/
                        districtList += "<option value=" + v.DistrictId + ">" + v.DistrictNameEng + '- (' + v.DistrictId + ')' + "</option>";
                    });
                }
                $("#MstEmployeeRegistration_PrDistrict").html(districtList);
            },
            failure: function () {
                //alert();
            },
            error: function () {
                //alert();
            }
        });
    }
    else {
        $("#MstEmployeeRegistration_PeDistrict").empty();
        let districtList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindDistrict",
            dataType: "json",
            data: { divisionId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        /* districtList += "<option value=" + v.DistrictId + ">" + v.DistrictId + '-' + v.DistrictNameEng + "</option>";*/
                        districtList += "<option value=" + v.DistrictId + ">" + v.DistrictId + '-' + v.DistrictNameEng + "</option>";
                    });
                }
                $("#MstEmployeeRegistration_PeDistrict").html(districtList);
            },
            failure: function () {
                //alert();
            },
            error: function () {
                //alert();
            }
        });
    }
}
function BindBlock(ths, selectedval) {
    $("#BlockId").html('');
    $("#PaymentAuthority_DDOorSankulCode").html('');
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
            $("#BlockId").html(blocklist);
            $("#VillageId").html("<option value=''>Select</option>");
            $("#JSKId").html("<option value=''>Select</option>");
            $("#SankulId").html("<option value=''>Select</option>");
            $("#PaymentAuthority_DDOorSankulCode").html("<option value=''>Select</option>");
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindVillageByBlock(ths) {

    let villagelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindVillageByBlock",
        data: { blockId: ths },
        success: function (response) {

            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        villagelist += "<option value=" + v.VillageId + ">" + v.VillageNameEng + '- (' + v.VillageCode + ')' + "</option>";
                    }
                });
            }
            $("#VillageId").html(villagelist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindVillageByBlockGFMS(ths) {

    let villagelist = "<option value=''>Please select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindVillageByBlockGFMS",
        data: { ddlBlock: ths },
        success: function (response) {

            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        villagelist += "<option value=" + v.VillageId + ">" + v.VillageNameEng + '- (' + v.VillageCode + ')' + "</option>";
                    }
                });
            }
            $("#ddlVillage").html(villagelist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindBank() {
    /*let banklist = "<option value=''>Select</option>";*/
    let banklist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindBank",
        /* data: { districtId: ths },*/
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    banklist += "<option value=" + v.BankId + ">" + v.BankName + "</option>";
                });
            }
            $("#BankId").html(banklist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindBankByIFSC(ths, selectedval) {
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
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindIFSCCode(ths, selectedval) {
    $("#BankId").empty();
    let ifsclist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindIFSCCode",
        data: { banktypeId: ths },
        success: function (response) {
            if (response != null) {
                if (response != null) {
                    $.each(response, function (i, v) {

                        ifsclist += "<option " + (selectedval === v.IFCSCodeId ? "Selected" : "") + " value=" + v.IFCSCodeId + ">" + v.IFSCCode + "</option>";
                    });
                }
                $("#IFCSCodeId").html(ifsclist);
                $("#BankId").html("<option value=''>Select</option>");
            }
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindMgmtGroupDetails(ths, selectedval) {
    // ;
    let MgmgGrouplist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindMgmtGroupDetails",
        data: { SchoolMgmtGroupId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        MgmgGrouplist += "<option " + (selectedval === v.SchoolMgmtGroupDetailId ? "Selected" : "") + " value=" + v.SchoolMgmtGroupDetailId + ">" + v.SchoolMgmtNameEng + '-(' + v.SchoolMgmtCode + ')' + "</option>";
                    }

                });
            }
            $("#SchoolMgmtGroupDetailId").html(MgmgGrouplist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindSchoolSubCategoryDetails(ths, selectedval) {
    // ;

    let SubCategoryDetailslist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindSchoolSubCategoryDetails",
        data: { SchoolCategoryId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        SubCategoryDetailslist += "<option " + (selectedval === v.SchoolSubCatDetailId ? "Selected" : "") + " value=" + v.SchoolSubCatDetailId + ">" + v.SchoolSubCatDetail + '- (' + v.SchoolSubCatDetailCode + ')' + "</option>";
                    }

                });
            }
            $("#SchoolSubCatDetailId").html(SubCategoryDetailslist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindGramPanchayat(ths, selectedval) {
    //;
    let GramPanchayatlist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindGramPanchayat",
        data: { blockId: ths },
        success: function (response) {

            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        GramPanchayatlist += "<option " + (selectedval === v.GramPanchayatId ? "Selected" : "") + " value=" + v.GramPanchayatId + ">" + v.GramPanchayatEng + '- (' + v.GramPanchayatCode + ')' + "</option>";
                    }

                });
            }
            $("#GramPanchayatId").html(GramPanchayatlist);
            $("#VillageId").html("<option value=''>Select</option>");
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindJanpadPanchayat(ths, selectedval) {
    //  ;
    let JanpadPanchayatlist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindJanpadPanchayat",
        data: { blockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        JanpadPanchayatlist += "<option " + (selectedval === v.JanpadPanchayatId ? "Selected" : "") + " value=" + v.JanpadPanchayatId + ">" + v.JanpadPanchayatEng + '- (' + v.JanpadPanchayatCode + ')' + "</option>";
                    }

                });
            }
            $("#JanpadPanchayatId").html(JanpadPanchayatlist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindVillage(ths, selectedval) {
    //  ;
    let Villagelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindVillage",
        data: { GramPanchayatId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        Villagelist += "<option " + (selectedval === v.VillageId ? "Selected" : "") + " value=" + v.VillageId + ">" + v.VillageNameEng + '- (' + v.VillageCode + ')' + "</option>";
                    }

                });
            }
            $("#VillageId").html(Villagelist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindJilaPanchayat(ths, selectedval) {
    //;
    let JilaPanchayatlist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindJilaPanchayat",
        data: { DistrictId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        JilaPanchayatlist += "<option " + (selectedval === v.JilaPanchayatId ? "Selected" : "") + " value=" + v.JilaPanchayatId + ">" + v.JilaPanchayaNameEng + '- (' + v.JilaPanchayaCode + ')' + "</option>";
                    }

                });
            }
            $("#JilaPanchayatId").html(JilaPanchayatlist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindNagarNigam(ths, selectedval) {
    // //debugger;
    let NagarNigamlist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindNagarNigam",
        data: { BlockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        NagarNigamlist += "<option " + (selectedval === v.NagarNigamId ? "Selected" : "") + " value=" + v.NagarNigamId + ">" + v.NagarNigamNameEng + '- (' + v.NagarNigamCode + ')' + "</option>";
                    }

                });
            }
            $("#NagarNigamId").html(NagarNigamlist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindNagarPalika(ths, selectedval) {
    //debugger;
    let NagarPalikalist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindNagarPalika",
        data: { BlockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        NagarPalikalist += "<option " + (selectedval === v.NagarPalikaId ? "Selected" : "") + " value=" + v.NagarPalikaId + ">" + v.NagarPalikaNameEng + '- (' + v.NagarPalikaCode + ')' + "</option>";
                    }

                });
            }
            $("#NagarPalikaId").html(NagarPalikalist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindHabitation(ths, selectedval) {
    //debugger;
    let Habitationlist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindHabitation",
        data: { VillageId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        Habitationlist += "<option " + (selectedval === v.HabitationId ? "Selected" : "") + " value=" + v.HabitationId + ">" + v.HabitationNameEng + '- (' + v.HabitationCode + ')' + "</option>";
                    }

                });
            }
            $("#HabitationId").html(Habitationlist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindParliamentary(ths, selectedval) {
    //debugger;
    let Parliamentarylist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindParliamentary",
        data: { DistrictId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        Parliamentarylist += "<option " + (selectedval === v.ParliamentaryId ? "Selected" : "") + " value=" + v.ParliamentaryId + ">" + v.ParliamentaryNameEng + '- (' + v.ParliamentaryCode + ')' + "</option>";
                    }

                });
            }
            $("#ParliamentaryId").html(Parliamentarylist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindAssembly(ths, selectedval) {
    //debugger;
    let Assemblylist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindAssembly",
        data: { DistrictId: ths },
        success: function (response) {

            if (response != null) {
                $.each(response, function (i, v) {
                    if (v.IsActive == true) {
                        Assemblylist += "<option " + (selectedval === v.AssemblyId ? "Selected" : "") + " value=" + v.AssemblyId + ">" + v.AssemblyNameEng + '- (' + v.AssemblyCode + ')' + "</option>";
                    }

                });
            }

            $("#AssemblyId").html(Assemblylist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

//Added by bhanu on 13-12-2023 Bind Sankul and School list
function BindSchoollist(ths) {
    //debugger;
    let Sankullist = "<option value=''>Select</option>";
    $.ajax({
        type: 'post',
        url: "/DropDowns/GetSchoolandSankulforMapping",
        data: { id: ths },
        success: function (data) {
            // debugger;
            $("#SankulId").children().remove().end().append("<option value='0'>Select</option>");
            if (data != null) {
                //  debugger;
                $.each(data, function (i, v) {
                    Sankullist += "<option value=" + v.sankulId + ">" + v.sankulName + "</option>";
                })
            }
            $("#SankulId").html(Sankullist);
        }
    });
}

function BindDistrictByStateId(ths, type) {
    // debugger;
    let districtList = "<option value=''>-- Select --</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetDistrictByStateId",
        data: { Id: ths },
        success: function (response) {
            if (ths == "") {
                response = null;
            }
            if (response != null) {
                $.each(response, function (i, v) {
                    /*districtList += "<option value=" + v.DistrictId + ">" + v.DistrictId + '-' + v.DistrictNameEng + "</option>";*/
                    districtList += "<option value=" + v.DistrictId + ">" + v.DistrictNameEng + '- (' + v.DistrictId + ')' + "</option>";
                });
            }
            if (type == "present") {
                $("#PrDistrict").html(districtList);
            }
            else if (type == "permanent") {
                $("#PeDistrict").html(districtList);
            }
            else {
                $("#DistrictId").html(districtList);
            }

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function GetSankulBySchoolId(ths) {
    let sankulList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetSankulBySchoolId",
        data: { Id: ths },
        success: function (response) {
            console.log(response);
            if (response != null) {
                $.each(response, function (i, v) {
                    sankulList += "<option value=" + v.SankulId + ">" + v.SankulId + "</option>";
                });
            }
            $("#SankulId").html(sankulList);

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindUsers(ths) {
    //debugger;
    let Userlist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetUserlistById",
        data: { Usertype: ths },
        success: function (response) {
            console.log(response);
            if (response != null) {
                // debugger;
                $.each(response, function (i, v) {
                    Userlist += "<option value=" + v.UserID + ">" + v.UserName + "</option>";
                });
            }
            $("#UserID").html(Userlist);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
//Add by Mohini on 05-02-2024
function BindBankType() {
    /*let banklist = "<option value=''>Select</option>";*/

    let banktypelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindBankType",

        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    banklist += "<option value=" + v.BankTypeId + ">" + v.BankTypeName + "</option>";
                });
            }
            $("#BankTypeId").html(banktypelist);

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
// Add by pawan on 08-02-2024
function BindUdiseCodeByBlockId(ths) {
    let Userlist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetUdiseCodeByBlockId",
        data: { BlockId: ths },
        success: function (response) {
            //debugger;
            if (response != null) {
                Userlist = "<option value=''>All</option>";
                $.each(response, function (i, v) {
                    Userlist += "<option value=" + v.SchoolId + ">" + v.UdiceCode + "</option>";
                });
            }
            else {
                Userlist = "<option value=''>No Recod Found</option>";
            }
            $("#SchoolId").html(Userlist);
        },
        failure: function () {

        },
        error: function () {

        }
    });
}
// Add by mohini on 13-02-2024
// Open by bhanu on 21/02/2024 for School Custmize report.
function BindJSKByBlock(ths, selectedval) {
    let jsklist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindJSKByBlockId",
        data: { BlockId: ths },
        success: function (response) {
            //debugger;
            if (response != null) {
                debugger;
                $.each(response, function (i, v) {
                    jsklist += "<option " + (selectedval === v.JSKId ? "Selected" : "") + " value=" + v.JSKId + ">" + v.JskNameEng + '- (' + v.JskCode + ')' + "</option>";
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
function BindOfficeTypeByOIS(ddlId, oisTypeId, selectedValue, defValue, defText, showDefVal, callback) {
    const apiUrl = '/DropDowns/GetOfficeTypesByOIS';
    const urlWithQuery = `${apiUrl}?oIStypeId=${oisTypeId}`;
    fnBindDropdown1(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, '0', callback);
}

function BindOfficeByOfficeTypeOIS(ddlId, oisTypeId, officeTypeId, selectedValue, defValue, defText, showDefVal, callback, IsStrlVal) {
    const apiUrl = '/DropDowns/GetOfficeByOfficeTypeOIS';
    const urlWithQuery = `${apiUrl}?oIStypeId=${oisTypeId}&OfficetypeId=${officeTypeId}`;
    if (IsStrlVal === '1') {
        IsStrlVal = '1';
    }
    else {
        IsStrlVal = '0';
    }
    return fnBindDropdown1(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsStrlVal, callback);
}
function fnBindDropdown1(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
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

function BindOffices(ths) {
    //debugger;
    let officelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindOfficelist",
        data: { OfficetypeId: ths },
        success: function (response) {
            //debugger;
            if (response != null) {

                $.each(response, function (i, v) {
                    officelist += "<option value=" + v.OfficeId + ">" + v.OfficeNameEng + '- (' + v.OfficeCode + ')' + "</option>";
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

// Added By Zaheer on 29/08/2024
function BindSchoolBySankulId(ths) {
    let schoolList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetSchoolBySankulId",
        data: { SankulId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    schoolList += "<option value=" + v.UdiceCode + ">" + v.SchoolNameEng + "</option>";
                });
            }
            else {
                schoolList = "<option value=''>No Record Found</option>";
            }
            $("#SchoolId").html(schoolList);
        },
        failure: function () {

        },
        error: function () {

        }
    });

}
// Added By Zaheer on 06/01/2025
function BindPanelByOISTypeId(ths) {
    let panelList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetPanelByOisType",
        data: { OISTypeId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    panelList += "<option value=" + v.Panel_Id + ">" + v.Panel_Name + "</option>";
                });
            }
            else {
                panelList = "<option value=''>No Record Found</option>";
            }
            $("#Panel_Id").html(panelList);
        },
        failure: function () {

        },
        error: function () {

        }
    });
}
function getUDISEcode(ddlId, divisionId, districtId, blockId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/DropDowns/getUDISEcode';
    const urlWithQuery = `${apiUrl}?divisionId=${divisionId}&districtId=${districtId}&blockId=${blockId}`;
    fnBindDropdown1(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

//Added By Bhanu on 27-09-2024
function BindDDOCodeByBlock_ForInstitute(ths) {
    $("#PaymentAuthority_DDOorSankulCode").empty();
    let sankulList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindDDOPaymentCode_ForInstitute",
        dataType: "json",
        data: { blockId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    sankulList += "<option value=" + v.OfficeId + ">" + v.OfficeNameEng + "</option>";
                });
            }
            $("#PaymentAuthority_DDOorSankulCode").html(sankulList);

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
    function GetTehsilByDistrictId(ths) {
        $("#TehsilId").empty();
        let TehsilList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/GetTehsilByDistrictId",
            dataType: "json",
            data: { districtId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        TehsilList += "<option value=" + v.TehsilId + ">" + v.TehsilEng + "</option>";
                    });
                }
                $("#TehsilId").html(TehsilList);

            },
            failure: function () {
                //alert();
            },
            error: function () {
                //alert();
            }
        });
    }
    function GetLocalBodyByBlockId(ths) {
        $("#LocalBodyId").empty();
        let LocalBodyList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/GetLocalBodyByBlockId",
            dataType: "json",
            data: { blockId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        LocalBodyList += "<option value=" + v.LocalBodyId + ">" + v.LocalBodyNameEng + "</option>";
                    });
                }
                $("#LocalBodyId").html(LocalBodyList);

            },
            failure: function () {
                //alert();
            },
            error: function () {
                //alert();
            }
        });
    }
    function GetZoneAndPanchayatByLocalBodyId(ths) {
        $("#ZonePanchaytId").empty();
        let ZonePanchaytList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/GetZoneAndPanchayatByLocalBodyId",
            dataType: "json",
            data: { localBodyId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        ZonePanchaytList += "<option value=" + v.ZonePanchaytId + ">" + v.ZonePanchaytEng + "</option>";
                    });
                }
                $("#ZonePanchaytId").html(ZonePanchaytList);

            },
            failure: function () {
                //alert();
            },
            error: function () {
                //alert();
            }
        });
}

//for Reports 
function BindDistrictByDivision(DivisionId) {
     debugger;
    let districtList = "<option value=''>-- Select --</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindDistrict",
        data: { divisionId: DivisionId },
        success: function (response) {
            
            if (response != null) {
                $.each(response, function (i, v) {
                    /*districtList += "<option value=" + v.DistrictId + ">" + v.DistrictId + '-' + v.DistrictNameEng + "</option>";*/
                    districtList += "<option value=" + v.DistrictId + ">" + v.DistrictNameEng + '- (' + v.DistrictId + ')' + "</option>";
                });
            }
            $("#DistrictId").html(districtList);
            

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function GetVillageByZonePanchayatId(ths) {
    debugger
    $("#VillageId").empty();
    let lstvillagemaster = "<option value='0'>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetVillageByZonePanchayat",
        dataType: "json",
        data: { id: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    lstvillagemaster += "<option value=" + v.VillageId + ">" + v.VillageNameEng + "</option>";
                });
            }
            $("#VillageId").html(lstvillagemaster);

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
function BindBlockByDisrtict(ths, selectedval) {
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