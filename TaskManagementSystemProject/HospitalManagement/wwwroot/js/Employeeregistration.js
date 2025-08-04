// Select Same data as per selected data
function SameValueSelectionSelect2Dropdown(_toDropdownId, _fromDropdownId) {
    //debugger;
    $(_toDropdownId).select2('destroy')
        .removeClass('form-control select2')
        .addClass('form-select');
    //document.getElementById(_toDropdownId).value = document.getElementById(_fromDropdownId).value;
    $(_toDropdownId).val($(_fromDropdownId).val());

    //$(_toDropdownId).select2()
    //	.removeClass('form-select')
    //	.addClass('form-control js-example-basic-single');
}

//Clear selection of Dropdown and Add Select2 in Dropdown
function ClearSelectionAddSelect2Dropdown(_DropdownId) {
    $(_DropdownId).select2()
        .removeClass('form-select')
        .addClass('form-control select2');

    $(_DropdownId).val(null);
}

function SelectInitialValue(dropdownid) {

    if ($(dropdownid).hasClass('select2-hidden-accessible')) {
        $(dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $(dropdownid).val("0");
    ;
    $(dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}




//Empty Select2 Dropdown
function emptySelect2Dropdown(dropdownid) {

    if ($(dropdownid).hasClass('select2-hidden-accessible')) {
        $(dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $(dropdownid).empty().html("<option selected='selected' value=''>Select</option>"); // Add default option
    ;
    $(dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}
function ClearSelection(dropdownid) {

    if ($(dropdownid).hasClass('select2-hidden-accessible')) {
        $(dropdownid).select2('destroy')
            .removeClass('form-control js-example-basic-single')
            .addClass('form-select');
    }

    $(dropdownid).empty().html("<option selected='selected' value=''>Select</option>"); // Add default option
    ;
    $(dropdownid).select2()
        .removeClass('form-select')
        .addClass('form-control js-example-basic-single');
}


function BindDivisionbyStateId(ths, type) {

    if (type == 'Present') {
        $("#PresentAddDivision").empty();
        let divisionList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindDivision",
            dataType: "json",
            data: { stateId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {

                        divisionList += "<option value=" + v.DivisionId + ">" + v.DivisionNameEng + '- (' + v.DivisionCode + ')' + "</option>";


                    });
                }
                $("#PresentAddDivision").html(divisionList);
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
        $("#PermenentAddDivision").empty();
        var isPresentAddressAsSame = document.getElementById('IsPrPerAddressSame').checked;
        emptySelect2Dropdown("#PermenentAddDistrict");
        emptySelect2Dropdown("#PermenentAddBlockId");
        let divisionList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindDivision",
            dataType: "json",
            data: { stateId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        divisionList += "<option value=" + v.DivisionId + ">" + v.DivisionNameEng + '- (' + v.DivisionCode + ')' + "</option>";
                    });
                }
                $("#PermenentAddDivision").html(divisionList);
                //debugger;
                if (isPresentAddressAsSame) {
                    $("#PermenentAddDivision").val($("#PresentAddDivision").val());
                } else {
                    document.getElementById('PermenentAddDivision').value = '';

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
}
function BindDistrictbyDivisionId(ths, type) {
    //debugger;
    if (type == 'Present') {
        $("#PresentAddDistrict").empty();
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
                        districtList += "<option value=" + v.DistrictId + ">" + v.DistrictNameEng + '- (' + v.DistrictCode + ')' + "</option>";
                    });
                }
                $("#PresentAddDistrict").html(districtList);
            },
            failure: function () {
                //alert();
            },
            error: function () {
                //alert();
            }
        });
    }
    else if (type == 'Permanent') {
        $("#PermenentAddDistrict").empty();
        emptySelect2Dropdown("#PermenentAddBlockId");
        var isPresentAddressAsSame = document.getElementById('IsPrPerAddressSame').checked;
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
                        districtList += "<option value=" + v.DistrictId + ">" + v.DistrictNameEng + '- (' + v.DistrictCode + ')' + "</option>";
                    });
                }
                $("#PermenentAddDistrict").html(districtList);
                if (isPresentAddressAsSame) {
                    $("#PermenentAddDistrict").val($("#PresentAddDistrict").val());
                } else {
                    document.getElementById('PermenentAddDistrict').value = '';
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
    else if (type == 'FirstApp') {
        $("#FirstAppDistrictId").empty();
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
                $("#FirstAppDistrictId").html(districtList);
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

function BindBlockbyDistrictId(ths, type) {
    //debugger;
    if (type == 'Present') {
        $("#PresentAddBlockId").empty();
        let blocklist = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindBlock",
            dataType: "json",
            data: { districtId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        /* districtList += "<option value=" + v.DistrictId + ">" + v.DistrictId + '-' + v.DistrictNameEng + "</option>";*/
                        blocklist += "<option value=" + v.BlockId + ">" + v.BlockNameEng + '- (' + v.BlockCode + ')' + "</option>";
                    });
                }
                $("#PresentAddBlockId").html(blocklist);
            },
            failure: function () {
                //alert();
            },
            error: function () {
                //alert();
            }
        });
    }
    else if (type == 'Permanent') {
        $("#PermenentAddBlockId").empty();
        var isPresentAddressAsSame = document.getElementById('IsPrPerAddressSame').checked;

        let blocklist = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindBlock",
            dataType: "json",
            data: { districtId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        /* districtList += "<option value=" + v.DistrictId + ">" + v.DistrictId + '-' + v.DistrictNameEng + "</option>";*/
                        blocklist += "<option value=" + v.BlockId + ">" + v.BlockNameEng + '- (' + v.BlockCode + ')' + "</option>";
                    });
                }
                $("#PermenentAddBlockId").html(blocklist);
                if (isPresentAddressAsSame) {
                    $("#PermenentAddBlockId").val($("#PresentAddBlockId").val());
                } else {
                    document.getElementById('PermenentAddBlockId').value = '';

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
    else if (type == 'FirstApp') {
        $("#FirstAppBlockId").empty();
        let blocklist = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindBlock",
            dataType: "json",
            data: { districtId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        /* districtList += "<option value=" + v.DistrictId + ">" + v.DistrictId + '-' + v.DistrictNameEng + "</option>";*/
                        blocklist += "<option value=" + v.BlockId + ">" + v.BlockNameEng + '- (' + v.BlockCode + ')' + "</option>";
                    });
                }
                $("#FirstAppBlockId").html(blocklist);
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

//function BindSankulbyBlockId(ths, type) {
//	//debugger;
//	if (type == 'FirstApp') {
//		$("#FirstAppSankulId").empty();
//		let sankulList = "<option value=''>Select</option>";
//		$.ajax({
//			type: "POST",
//			url: "/DropDowns/BindSankulbyBlock",
//			dataType: "json",
//			data: { blockId: ths },
//			success: function (response) {
//				if (response != null) {
//					$.each(response, function (i, v) {
//						sankulList += "<option value=" + v.UserID + ">" + v.UserID + '-' + v.UserName + "</option>";
//					});
//				}
//				$("#FirstAppSankulId").html(sankulList);
//			},
//			failure: function () {
//				//alert();
//			},
//			error: function () {
//				//alert();
//			}
//		});
//	}
//	else {
//		$("#SankulId").empty();
//		let sankulList = "<option value=''>Select</option>";
//		$.ajax({
//			type: "POST",
//			url: "/DropDowns/BindSankulbyBlock",
//			dataType: "json",
//			data: { blockId: ths },
//			success: function (response) {
//				if (response != null) {
//					$.each(response, function (i, v) {
//						sankulList += "<option value=" + v.UserID + ">" + v.UserID + '-' + v.UserName + "</option>";
//					});
//				}
//				$("#SankulId").html(sankulList);
//			},
//			failure: function () {
//				//alert();
//			},
//			error: function () {
//				//alert();
//			}
//		});
//	}
//}
function BindofficebySankulId(ths, type) {
    //debugger;
    if (type == 'FirstApp') {
        $("#FirstAppPostingOfficeId").empty();
        //let officeList = "<option value=''>Select</option>";
        let officeList = "";
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetOfficeBySankulId",
            dataType: "json",
            data: { SankulId: ths },
            success: function (response) {
                if (response != null) {
                    " + v.SchoolNameEng + '- (' + v.UdiceCode + ')' + "
                    $.each(response, function (i, v) {
                        officeList += "<option value=" + v.SchoolId + ">" + v.SchoolNameEng + "</option>";
                    });
                }
                $("#FirstAppPostingOfficeId").html(officeList);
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
        $("#PostingOfficeId").empty();
        //let officeList = "<option value=''>Select</option>";
        let officeList = "";
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetOfficeBySankulId",
            dataType: "json",
            data: { SankulId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        officeList += "<option value=" + v.SchoolId + ">" + v.SchoolNameEng + "</option>";
                    });
                }
                $("#PostingOfficeId").html(officeList);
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
function BindSankulbyBlockId(ths, type) {
    var OISTypeId = $("#FirstAppOISTypeId").val();
    /*if (OISTypeId == 3) {*/
    if (type == 'FirstApp') {
        $("#FirstAppSankulId").empty();
        let sankulList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/SchoolRegistration/BindSankulByBlock",
            dataType: "json",
            data: { blockId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        sankulList += "<option value=" + v.SankulId + ">" + v.SankulName + '-(' + v.SankulCode + ')' + "</option>";
                    });
                }
                $("#FirstAppSankulId").html(sankulList);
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
        $("#SankulId").empty();
        let sankulList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/SchoolRegistration/BindSankulbyBlock",
            dataType: "json",
            data: { blockId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        sankulList += "<option value=" + v.SankulId + ">" + v.SankulName + '-(' + v.SankulCode + ')' + "</option>";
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
    //}
    //debugger;

}
function Bindoffice(ths) {

    var BlockId = $("#FirstAppBlockId").val();
    var OfficeTypeId = $("#FirstAppPostingOfficeTypeId").val();
    var OISTypeId = $("#FirstAppOISTypeId").val();
    /*if (OISTypeId == 1) {*/

    let officeList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/EmployeeRegistration/GetOfficeByParam",
        dataType: "json",
        data: { SankulId: ths, BlockId: BlockId, OfficeTypeId: OfficeTypeId, OISTypeId: OISTypeId },
        success: function (response) {
            if (response != null) {

                $.each(response, function (i, v) {
                    officeList += "<option value=" + v.Value + ">" + v.Text + "</option>";
                });
            }
            $("#FirstAppPostingOfficeId").html(officeList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
    /*}*/




}

function ValidateDOB(ths) {
    ths = new Date(ths);
    // var datePart = ths.match(/\d+/g),
    //     year = datePart[0],
    //     month = datePart[1], day = datePart[2];
    const day = ths.toLocaleString('default', { day: '2-digit' });
    const month = ths.toLocaleString('default', { month: '2-digit' });
    const year = ths.toLocaleString('default', { year: 'numeric' });
    var dateString = day + '/' + month + '/' + year;

    var regex = /(((0|1)[0-9]|2[0-9]|3[0-1])\/(0[1-9]|1[0-2])\/((19|20)\d\d))$/;

    var result = true;
    if (regex.test(dateString)) {
        var parts = dateString.split("/");
        var dtDOB = new Date(parts[1] + "/" + parts[0] + "/" + parts[2]);
        var dtCurrent = new Date();

        if (dtCurrent.getFullYear() - dtDOB.getFullYear() < 18) {
            document.getElementById("_Dob").value = '';
            alert("Invalid Date of Birth");
        }

        if (dtCurrent.getFullYear() - dtDOB.getFullYear() == 18) {

            if (dtCurrent.getMonth() < dtDOB.getMonth()) {
                document.getElementById("_Dob").value = '';
                alert("Invalid Date of Birth");
            }
            if (dtCurrent.getMonth() == dtDOB.getMonth()) {
                if (dtCurrent.getDate() < dtDOB.getDate()) {
                    document.getElementById("_Dob").value = '';
                    alert("Invalid Date of Birth");
                }
            }
        }
        var endDob = new Date();
        var msYear = 60 * 60 * 24 * 1000 * 365.25;
        var daysOld = (endDob - dtDOB);
        var age = Math.floor(daysOld / msYear);
        $("#Age").removeAttr("readonly");
        $("#Age").val(age)
        $("#Age").attr("readonly", "readonly");
        $("#EmpRetirementDate").removeAttr("readonly");
        $("#CurEmpRetirementDate").removeAttr("readonly");
        var retire = new Date(dtDOB);
        retire.setFullYear(dtDOB.getFullYear() + eval(62))
        var retireDay = '';
        var retireMonth = '';
        if (retire.getDate() > 0 && retire.getDate() < 10) {
            retireDay = String(retire.getDate()).padStart(2, '0');
        }
        else {
            retireDay = retire.getDate();
        }
        if ((retire.getMonth() + 1) > 0 && (retire.getMonth() + 1) < 10) {
            retireMonth = String(retire.getMonth() + 1).padStart(2, '0');
        }
        else {
            retireMonth = (retire.getMonth() + 1);
        }
        var retireDate = ((retire.getFullYear()) + '-' + (retireMonth) + '-' + (retireDay))
        $("#EmpRetirementDate").val(retireDate);
        $("#CurEmpRetirementDate").val(retireDate);
        $("#EmpRetirementDate").attr("readonly", "readonly");
        $("#CurEmpRetirementDate").attr("readonly", "readonly");

    } else {
        //alert("Enter date in dd/MM/yyyy format ONLY.");
        //args.IsValid = false;

    }
}
function validateCertificatedate(val) {
    //debugger
    if (val === '1') {
        ValidateDiv('Yes', 'dvCertificateDate');
    }
    else if (val === '0' || val === '') {
        ValidateDiv('No', 'dvCertificateDate');
    }
    else {
        ValidateDiv('No', 'dvCertificateDate');
    }
}

function IsPanExists(ths, empRegId) {
    //debugger;
    var PanValContent = ths;
    var panVal = PanValContent.toUpperCase();
    var regpan = /^([A-Z]){5}([0-9]){4}([A-Z]){1}$/;

    if (regpan.test(panVal)) {

        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/IsDataExists",
            data: { Id: panVal, chkType: 'Pan', emprId: empRegId },
            success: function (response) {
                if (response == 1) {
                    swal.fire("Warning", "PAN No : " + panVal + " already exists.", "warning");
                    document.getElementById("PAN").value = '';
                }

            },
            failure: function () {
                swal.fire("Sorry", "Please try after sometime.", "error");
            },
            error: function () {
                swal.fire("Sorry", "Please try after sometime.", "error");
            }
        });
    } else {

        swal.fire("Warning", "PAN No : " + panVal + " is invalid.", "warning");
        document.getElementById("PAN").value = "";
    }
}

//function IsSamagraExists(ths, empRegId) {
//	//debugger;
//	var PanValContent = ths;
//	var panVal = PanValContent.toUpperCase();
//	var regpan = /^[1-5]{1}[0-9]{8}$/;

//	if (regpan.test(panVal)) {

//		$.ajax({
//			type: "POST",
//			url: "/EmployeeRegistration/IsDataExists",
//			data: { Id: panVal, chkType: 'Samagra', emprId: empRegId },
//			success: function (response) {
//				if (response == 1) {
//					swal.fire("Warning", "Samagra ID : " + panVal + " already exists.", "warning");
//					document.getElementById("SamagraIdNo").value = '';
//				}

//			},
//			failure: function () {
//				swal.fire("Sorry", "Please try after sometime.", "error");
//			},
//			error: function () {
//				swal.fire("Sorry", "Please try after sometime.", "error");
//			}
//		});
//	} else {

//		swal.fire("Warning", "Samagra ID : " + panVal + " is invalid.", "warning");
//		document.getElementById("SamagraIdNo").value = "";
//	}
//}

function getSamagraInfo(ths, empRegId) {
    //debugger;
    var SamagraVal = ths;
    var regSamagra = /^[1-5]{1}[0-9]{8}$/;

    if (regSamagra.test(SamagraVal)) {

        //$.ajax({
        //    type: "POST",
        //    url: "/EmployeeRegistration/IsDataExists",
        //    data: { Id: SamagraVal, chkType: 'Samagra', emprId: empRegId },
        //    success: function (response) {
        //        if (response == 1) {
        //            swal.fire("Warning", "Samagra ID : " + SamagraVal + " already exists.", "warning");
        //            document.getElementById("SamagraIdNo").value = '';
        //        } else {

        //            $.ajax({
        //                type: "POST",
        //                url: "/EmployeeRegistration/GetSamagraMemberData",
        //                data: { SamagraMemberId: SamagraVal },
        //                success: function (response) {
        //                    if (response != null) {
        //                        if (response.Msg === "ResponseData") {
        //                            if (response.Data.Status != "1") {
        //                                swal.fire("Sorry", response.Data.Msg, "error");
        //                                document.getElementById("SamagraIdNo").value = '';
        //                                ClearEnableDataBySamagra();
        //                            }

        //                        } else if (response.Msg === "MemberData") {
        //                            if (response.Data != null) {
        //                                //document.getElementById("SamagraIdNo").value = response.Data.SamagraId;
        //                                document.getElementById("FirstName").value = response.Data.firstName;
        //                                document.getElementById("MiddleName").value = response.Data.MiddleName;
        //                                document.getElementById("LastName").value = response.Data.lastName;
        //                                document.getElementById("FatherHusbandName").value = response.Data.fatherName;
        //                                //document.getElementById("Dob").value = response.Data.DOB; // format date
        //                                const dobString = response.Data.DOB;
        //                                $('#Dob').datepicker('setDate', dobString);
        //                                ageCalculator(document.getElementById("Dob").value, 'Age');
        //                                $("#Gender").select2('destroy').removeClass('form-control select2').addClass('form-select');
        //                                $("#CasteId").select2('destroy').removeClass('form-control select2').addClass('form-select');
        //                                $("#Gender").val(response.Data.gender_id);
        //                                $("#CasteId").val(response.Data.category_id);
        //                                BindSubCasteList(response.Data.category_id)
        //                                DisableEmpPrefilledDataBySamagraNo();
        //                                ClearValidationsEmpPrefilledDataBySamagra();
        //                            }
        //                            else {
        //                                swal.fire("Sorry", "Please try after sometime.", "error");
        //                                ClearEnableDataBySamagra();
        //                            }
        //                        }
        //                    }

        //                },
        //                failure: function () {
        //                    swal.fire("Sorry", "Please try after sometime.", "error");
        //                },
        //                error: function () {
        //                    swal.fire("Sorry", "Please try after sometime.", "error");
        //                }
        //            });
        //        }

        //    },
        //    failure: function () {
        //        swal.fire("Sorry", "Please try after sometime.", "error");
        //    },
        //    error: function () {
        //        swal.fire("Sorry", "Please try after sometime.", "error");
        //    }
        //});
    } else {

        swal.fire("Warning", "Samagra ID : " + SamagraVal + " is invalid.", "warning");
        document.getElementById("SamagraIdNo").value = "";
        ClearEnableDataBySamagra();

    }
}

function DisableEmpPrefilledDataBySamagraNo() {
    document.getElementById("FirstName").disabled = true;
    document.getElementById("MiddleName").disabled = true;
    document.getElementById("LastName").disabled = true;
    document.getElementById("FatherHusbandName").disabled = true;
    document.getElementById("Dob").disabled = true;
    document.getElementById("Gender").disabled = true;
    document.getElementById("CasteId").disabled = true;
}
function EnableEmpPrefilledDataBySamagraNo() {
    document.getElementById("FirstName").disabled = false;
    document.getElementById("MiddleName").disabled = false;
    document.getElementById("LastName").disabled = false;
    document.getElementById("FatherHusbandName").disabled = false;
    document.getElementById("Dob").disabled = false;
    document.getElementById("Gender").disabled = false;
    document.getElementById("CasteId").disabled = false;
}

//function EnableEmpPrefilledData() {

//    document.getElementById("ApplicationNo").disabled = false;
//    document.getElementById("EmployeeClassId").disabled = false;

//}


function IsApplicationNoExists(ths, empRegId) {
    //debugger;
    var PanValContent = ths;
    var panVal = PanValContent.toUpperCase();


    $.ajax({
        type: "POST",
        url: "/EmployeeRegistration/IsDataExists",
        data: { Id: panVal, chkType: 'ApplicationNo', emprId: empRegId },
        success: function (response) {
            if (response == 1) {
                swal.fire("Warning", "Application No. : " + panVal + " already exists.", "warning");
                document.getElementById("ApplicationNo").value = '';
            } else {
                fnGetAnukampaData(ths);
            }

        },
        failure: function () {
            swal.fire("Sorry", "Please try after sometime.", "error");
        },
        error: function () {
            swal.fire("Sorry", "Please try after sometime.", "error");
        }
    });

}

function fnGetAnukampaData(vNo) {
    let iEmpRegistrationType = document.getElementById("EmpRegistrationType").value;
    if (iEmpRegistrationType == '2') {
        //var vNo = $("#ApplicationNo").val();
        if (vNo != null) {
            if (vNo.length == 15) {
                $.ajax({
                    url: "/EmployeeRegistration/GetAnuKampaData",
                    type: 'POST',
                    data: { ApplicationNo: vNo },
                    success: function (response) {

                        if (response != null) {
                            debugger
                            if (response == "NotFound") {
                                Swal.fire("Warning", "Employee details not available for the entered Application No.", "warning");
                                $("#ApplicationNo").val("");
                            } else {
                                ClearValidationsEmpPrefilledData();
                                var jsonString = JSON.parse(response);
                                $("#FirstName").val(jsonString[0].AplicantName);
                                $("#FatherHusbandName").val(jsonString[0].FatherHusBandName);
                                $("#Dob").val(jsonString[0].DateOfBirth);
                                if (jsonString[0].DateOfBirth != "") ValidateDOB(jsonString[0].DateOfBirth);
                                $("#Gender").val(jsonString[0].GenderId).trigger('change');
                                $("#CasteId").val(jsonString[0].CasteId).trigger('change');
                                if ("@OISId" != "0") {
                                    if ("@OISId" == "3") {
                                        if (jsonString[0].SchoolId != null)
                                            $("#PostingOfficeId").val(jsonString[0].SchoolId).trigger('change');
                                    }
                                }

                            }
                        }
                    },
                    error: function (response) {

                    }
                });
            }
        }
    }
}


function IsMobileNoExists(ths, empRegId) {
    //debugger;
    var PanValContent = ths;
    var panVal = PanValContent.toUpperCase();
    var regEx = /^[6-9]{1}[0-9]{9}$/;
    if (regEx.test(panVal)) {
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/IsDataExists",
            data: { Id: panVal, chkType: 'MobileNo', emprId: empRegId },
            success: function (response) {
                if (response == 1) {
                    swal.fire("Warning", "Mobile No. : " + panVal + " already exists.", "warning");
                    document.getElementById("MobileNo").value = '';
                }

            },
            failure: function () {
                swal.fire("Sorry", "Please try after sometime.", "error");
            },
            error: function () {
                swal.fire("Sorry", "Please try after sometime.", "error");
            }
        });
    }
    else {
        swal.fire("Warning", "Entered Mobile No. : " + panVal + " is invalid.", "warning");
        document.getElementById("MobileNo").value = '';
    }


}
function IsRollNoExists(ths, empRegId) {
    //debugger;
    var PanValContent = ths;
    var panVal = PanValContent.toUpperCase();


    $.ajax({
        type: "POST",
        url: "/EmployeeRegistration/IsDataExists",
        data: { Id: panVal, chkType: 'RollNo', emprId: empRegId },
        success: function (response) {
            if (response == 1) {
                swal.fire("Warning", "RollNo : " + panVal + " already exists.", "warning");
                document.getElementById("EmpRollNo").value = '';
            } else {
                BindEmpPreFillData(ths);
            }

        },
        failure: function () {
            swal.fire("Sorry", "Please try after sometime.", "error");
        },
        error: function () {
            swal.fire("Sorry", "Please try after sometime.", "error");
        }
    });

}

function BindEmpPreFillData(strRollNo) {
    if (strRollNo != "") {
        //var EmpRollNo = document.getElementById("EmpRollNo").value;
        $.ajax({
            url: "/EmployeeRegistration/GetEmpDetailsByRollNo",
            type: 'POST',
            data: { EmpRollNo: strRollNo }, // Pass the EmpRollNo as a JSON object
            success: function (response) {
                if (response != null) {
                    document.getElementById("ApplicationNo").value = response.Registration.ApplicationNo;

                    // Official Info
                    /*	$("#EmployeeClassId").val(response.OfficialInfo.EmployeeClassId);*/
                    //document.getElementById("EmployeeClassId").value = response.OfficialInfo.EmployeeClassId;

                    $("#EmployeeClassId").select2('destroy')
                        .removeClass('form-control select2')
                        .addClass('form-select');
                    $("#EmployeeClassId").val(response.OfficialInfo.EmployeeClassId);
                    ClearValidationsEmpPrefilledData();
                    DisableEmpPrefilledDataByRollNo();
                }
                else {

                    ClearEnableData();
                    swal.fire("Warning", "Employee details not available for the entered Roll No!", "warning");

                }
            },
            error: function (response) {
                console.log("Error: " + response.statusText);
                ClearEnableData();
                swal.fire("Warning", "Employee details not available for the entered Roll No!", "warning");

            }
        });

    }
    else {
        ClearEnableData();

        swal.fire("Warning", "Please enter a valid Employee Roll No.", "warning");

    }

}

function ClearValidationsEmpPrefilledData() {
    clearValidation("ApplicationNo");
    clearValidation("EmployeeClassId");

} function ClearValidationsEmpPrefilledDataBySamagra() {
    clearValidation("FirstName");
    clearValidation("MiddleName");
    clearValidation("LastName");
    clearValidation("FatherHusbandName");
    clearValidation("Dob");
    clearValidation("Age");
    clearValidation("Gender");
    clearValidation("CasteId");

}

function ClearEnableDataBySamagra() {
    EnableEmpPrefilledDataBySamagraNo();
    document.getElementById("ApplicationNo").value = "";
    document.getElementById("FirstName").value = "";
    document.getElementById("MiddleName").value = "";
    document.getElementById("LastName").value = "";
    document.getElementById("FatherHusbandName").value = "";
    document.getElementById("Dob").value = ""; // format date
    document.getElementById("Age").value = ""; // format date
    $("#Gender").val("");
    $("#CasteId").val("");
    $("#Gender").select2().removeClass('form-select').addClass('form-control select2');
    $("#CasteId").select2().removeClass('form-select').addClass('form-control select2');

}

function IsAadharExits(ths, empRegId) {
    //debugger;
    var AadharVal = ths;
    var regpan = /^([0-9]{12})$/;

    if (regpan.test(AadharVal)) {

        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/IsDataExists",
            data: { Id: ths, chkType: 'Aadhar', emprId: empRegId },
            success: function (response) {
                if (response == 1) {
                    swal.fire("Warning", "Aadhar No : " + ths + " already exists.", "warning");
                    document.getElementById("Aadhaar").value = '';
                }

            },
            failure: function () {
                swal.fire("Sorry", "Please try after sometime.", "error");
            },
            error: function () {
                swal.fire("Sorry", "Please try after sometime.", "error");
            }
        });
    } else {

        swal.fire("Warning", "Aadhaar No : " + AadharVal + " is invalid.", "warning");
        document.getElementById("Aadhaar").value = "";
    }
}
function displayImage(profiledata) {
    var form = new FormData();
    form.append("ProfilePicture", (profiledata[0].files[0].name));
    form.append('file', profiledata[0].files[0]);
    //swal.fire({
    //	text: "Are You Sure You want to Upload Profile Picture?",
    //	type: "warning",
    //	icon: "question",
    //	showCancelButton: true,
    //	confirmButtonColor: "#DD6B55",
    //	confirmButtonText: "Yes",
    //	closeOnConfirm: false
    //}).then(function (isConfirm) {
    //	if (isConfirm.dismiss !== "cancel" && isConfirm.dismiss !== "esc") {
    $.ajax({
        url: "/EmployeeRegistration/Upload",
        processData: false,
        contentType: false,
        type: 'POST',
        data: form,
        success: function (response) {
            // $("#dvProfilePic").load(response);
            $("#dvProfilePic").html(response);
        },
        error: function (response) {
            window.location.reload();
        }
    });
    //	}
    //});
}
function ValidteDecimalControl(control, controlText) {
    // var regex = "/^[1-9]?[0-9]{1}$|^100$/";

    var regexpercent = new RegExp("/^([1-9][0-9]?|100)$/");
    controlValue = $('#' + control).val();
    if (controlValue != "" && controlValue != undefined) {

        if (!isNaN(controlValue)) {
            valueFormat = /^[0-9]+\.[0-9][0-9]$/;
            isValid = valueFormat.test(controlValue);
            if (isValid) {
                var spn = $('#' + control).closest('.form-group').find('.text-danger');
                spn.text(controlText);
                return false;
            }
            else {
                var spn = $('#' + control).closest('.form-group').find('.text-danger');
                spn.text('');
                return true;
            }
            // if (controlValue >= 1 && controlValue <= 100) {
            // 	var spn = $('#' + control).closest('.form-group').find('.text-danger');
            // 	spn.text('');
            // 	return true;
            // }
            // else {
            // 	var spn = $('#' + control).closest('.form-group').find('.text-danger');
            // 	spn.text(controlText);
            // 	return false;
            // }
        }
        else {
            var spn = $('#' + control).closest('.form-group').find('.text-danger');
            spn.text(controlText);
            return false;
        }

    }
    else {
        var spn = $('#' + control).closest('.form-group').find('.text-danger');
        spn.text(controlText);
        return false;
    }
}
function ValidateDateonload(control, controlText) {
    //debugger;
    var birthDate = $("#" + control).val();
    if (birthDate === "" || birthDate === undefined || birthDate === '') {
        var spn = $("#" + control).closest('.form-group').find('.text-danger');
        spn.text(controlText);
        return false;
    }
    else {
        var spn = $("#" + control).closest('.form-group').find('.text-danger');
        spn.text('');
    }
    if (birthDate.match(/^\d{4}-\d{2}-\d{2}$/) == false) {
        var spn = $("#" + control).closest('.form-group').find('.text-danger');
        spn.text('invalid date');
        return false;
    }
    else {
        return true;
    }
}

function ValidateHeight(ths) {
    var regex = /([1-9][0-9]*(\.[0-9]*[1-9])?|0\.[0-9]*[1-9])$/
    var result = true;
    if (regex.test(ths)) {
    }
    else {
        alert("Invalid Height in Feet.")
    }
}
function activaTab(tab) {
    $('.nav-pills a[href="#' + tab + '"]').tab('show');
};
function BindFields(val) {

    ClearSelectionAddSelect2Dropdown('#HandicappedTypeId');
    ClearSelectionAddSelect2Dropdown('#HandicappedPercentageId');


    if (val == "1") {
        $("#dvHandicappedType").removeAttr("style");
        $("#dvHandicappedType").attr("style", "display:block");
        $("#dvHandicappedPercent").removeAttr("style");
        $("#dvHandicappedPercent").attr("style", "display:block");
    }

    else {
        $("#dvHandicappedType").removeAttr("style");
        $("#dvHandicappedType").attr("style", "display:none");
        $("#dvHandicappedPercent").removeAttr("style");
        $("#dvHandicappedPercent").attr("style", "display:none");
        clearValidation("HandicappedTypeId");
        clearValidation("HandicappedPercentageId");
    }
}
function BindCriticalIllnesstype(val) {
    //debugger;
    clearValidation("CriticalillnessTypeId");

    if (val == "1") {

        $("#dvCriticalillnessType").removeAttr("style");
        $("#dvCriticalillnessType").attr("style", "display:block");

    }
    else {
        ClearSelectionAddSelect2Dropdown('#CriticalillnessTypeId');
        $("#dvCriticalillnessType").removeAttr("style");
        $("#dvCriticalillnessType").attr("style", "display:none");

    }
}
function ValidateSpouse(spouse) {
    if (spouse == "1") {
        $("#dvSpouseDepartment").removeAttr("style")
        $("#dvSpouseDepartment").attr("style", "display:block");
        $("#dvSpouseAddress").removeAttr("style")
        $("#dvSpouseAddress").attr("style", "display:block");

        //$("#SpDepartmentName").val('');
        SelectInitialValue("#SpouseDepartmentId");
        $("#SpOfficeAddress").val('');
        // $("#_IsSpouseGovtEmployee").val('');
    } else {
        $("#dvSpouseDepartment").removeAttr("style")
        $("#dvSpouseDepartment").attr("style", "display:none");
        $("#dvSpouseAddress").removeAttr("style")
        $("#dvSpouseAddress").attr("style", "display:none");
        //clearValidation("SpDepartmentName");
        clearValidation("SpouseDepartmentId");
        clearValidation("SpOfficeAddress");
        //$("#SpDepartmentName").val('');
        SelectInitialValue("#SpouseDepartmentId");
        $("#SpOfficeAddress").val('');
        // $("#_IsSpouseGovtEmployee").val('');
    }
}
function percentageControlTest(control, controlText) {
    // var regex = "/^[1-9]?[0-9]{1}$|^100$/";

    var regexpercent = new RegExp("/^([1-9][0-9]?|100)$/");
    controlValue = $('#' + control).val();
    if (controlValue != "" && controlValue != undefined) {

        if (!isNaN(controlValue)) {
            if (controlValue >= 1 && controlValue <= 100) {
                var spn = $('#' + control).closest('.form-group').find('.text-danger');
                spn.text('');
                return true;
            }
            else {
                var spn = $('#' + control).closest('.form-group').find('.text-danger');
                spn.text(controlText);
                return false;
            }
        }
        else {
            var spn = $('#' + control).closest('.form-group').find('.text-danger');
            spn.text(controlText);
            return false;
        }

    }
    else {
        var spn = $('#' + control).closest('.form-group').find('.text-danger');
        spn.text(controlText);
        return false;
    }
}
function ValidateDiv(val, divName) {
    if (val == 'Yes') {
        var spn = $("#" + divName).find('.text-danger');
        spn.text('');
        $("#" + divName).removeAttr("style");
        $("#" + divName).attr("style", "display:block;");
    }
    else {
        var spn = $("#" + divName).find('.text-danger');
        spn.text('');
        $("#" + divName).removeAttr("style");
        $("#" + divName).attr("style", "display:none;");
    }
}
function ValidatePayScale(val) {
    //debugger;
    SelectInitialValue("#FirstAppLevelId");
    SelectInitialValue("#FirstAppPayScaleId");
    SelectInitialValue("#FirstAppBasicPayId");
    SelectInitialValue("#FirstAppGrad_PayId");
    //SelectInitialValue("#FirstAppBasicPay");
    $("#FirstAppBasicPay").val('');

    let position = val.search('7th Pay');
    let position1 = val.search('Seventh Pay');

    ValidateDiv('No', 'dvLevelId');
    ValidateDiv('No', 'dvfirstPayScaleId');
    ValidateDiv('No', 'dvfirstGradePayId');
    ValidateDiv('No', 'dvfirstBasicPayId');
    ValidateDiv('No', 'dvfirstBasicPay');

    if (position >= 0 || position1 >= 0) {
        ValidateDiv('Yes', 'dvfirstLevelId');
        ValidateDiv('Yes', 'dvfirstPayScaleId');
        ValidateDiv('Yes', 'dvfirstBasicPayId');
        ValidateDiv('No', 'dvfirstGradePayId');
        ValidateDiv('No', 'dvfirstBasicPay');

    }
    else {
        let position2 = val.search('Pay');
        if (position2 >= 0) {
            ValidateDiv('No', 'dvfirstLevelId');
            ValidateDiv('Yes', 'dvfirstPayScaleId');
            ValidateDiv('Yes', 'dvfirstGradePayId');
            ValidateDiv('No', 'dvfirstBasicPayId');
            ValidateDiv('Yes', 'dvfirstBasicPay');
        }

    }
}
function ValidateCurPayScale(val) {

    SelectInitialValue("#Grad_PayId");
    SelectInitialValue("#LevelId");
    SelectInitialValue("#PayScaleId");
    SelectInitialValue("#BasicPayId");
    //SelectInitialValue("#BasicPay");
    $("#BasicPay").val('');

    ValidateDiv('No', 'dvLevelId');
    ValidateDiv('No', 'dvPayScaleId');
    ValidateDiv('No', 'dvGradePayId');
    ValidateDiv('No', 'dvBasicPayId');
    ValidateDiv('No', 'dvBasicPay');

    let position = val.search('7th Pay');
    let position1 = val.search('Seventh Pay');
    if (position >= 0 || position1 >= 0) {
        ValidateDiv('Yes', 'dvLevelId');
        ValidateDiv('Yes', 'dvPayScaleId');
        ValidateDiv('Yes', 'dvBasicPayId');
        ValidateDiv('No', 'dvGradePayId');
        ValidateDiv('No', 'dvBasicPay');
    }
    else {
        let position2 = val.search('Pay');
        if (position2 >= 0) {
            ValidateDiv('No', 'dvLevelId');
            ValidateDiv('Yes', 'dvPayScaleId');
            ValidateDiv('Yes', 'dvGradePayId');
            ValidateDiv('No', 'dvBasicPayId');
            ValidateDiv('Yes', 'dvBasicPay');

        }

    }
}
function validatePayScal(val) {
    if (val != '-- Select --') {
        let position = val.search('7th Pay');
        let position1 = val.search('Seventh Pay');
        var isvalid = false;
        if (position >= 0 || position1 >= 0) {
            isvalid = ValidateDateonload("LevelId", "Field is required.");
            if (isvalid) {
                isvalid = ValidateDateonload("PayScaleId", "Field is required.");
                if (isvalid) {
                    isvalid = ValidateDateonload("BasicPayId", "Field is required.");
                    if (isvalid) { return isvalid; } else { return isvalid; }
                } else { return isvalid; }
            } else { return isvalid; }
        }
        else {
            let position2 = val.search('Pay');
            if (position2 >= 0) {
                isvalid = ValidateDateonload("PayScaleId", "Field is required.");
                if (isvalid) {
                    isvalid = ValidateDateonload("GradePayId", "Field is required.");
                    if (isvalid) {
                        isvalid = ValidateDateonload("BasicPay", "Field is required.");
                        if (isvalid) { return isvalid; } else { return isvalid; }
                    } else { return isvalid; }
                } else { return isvalid; }
            }
        }
    }
    else {
        return true;
    }
}
function validateCurPayScal(val) {
    if (val != '-- Select --') {
        let position = val.search('7th Pay');
        let position1 = val.search('Seventh Pay');
        var isvalid = false;
        if (position >= 0 || position1 >= 0) {
            isvalid = ValidateDateonload("CurLevelId", "Field is required.");
            if (isvalid) {
                isvalid = ValidateDateonload("CurPayScaleId", "Field is required.");
                if (isvalid) {
                    isvalid = ValidateDateonload("CurBasicPayId", "Field is required.");
                    if (isvalid) { return isvalid; } else { return isvalid; }
                } else { return isvalid; }
            } else { return isvalid; }


        }
        else {
            let position2 = val.search('Pay');
            if (position2 >= 0) {
                isvalid = ValidateDateonload("CurPayScaleId", "Field is required.");
                if (isvalid) {
                    isvalid = ValidateDateonload("CurGradePayId", "Field is required.");
                    if (isvalid) {
                        isvalid = ValidateDateonload("CurBasicPay", "Field is required.");
                        if (isvalid) { return isvalid; } else { return isvalid; }
                    } else { return isvalid; }
                } else { return isvalid; }
            }
        }
    }
    else {
        return true;
    }
}

// Alphabet Charactes Only
function allowOnlyEnglish(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    // Replace multiple consecutive spaces with a single space
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    // Remove non-English letters and extra spaces
    const sanitizedValue = cleanedValue.replace(/[^A-Za-z\s]+/g, '');
    // Update the textbox value
    textBox.value = sanitizedValue;
}


// AlphabetNumeric Only
function allowAlphaNumeric(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    // Replace multiple consecutive spaces with a single space
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    // Remove non-English letters and extra spaces
    const sanitizedValue = cleanedValue.replace(/[^A-Za-z0-9\s]+/g, '');
    // Update the textbox value
    textBox.value = sanitizedValue;
}


// AlphabetNumericSomeSpecialChar  (),.-  Only
function allowSpecialAlphaNumeric(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    // Replace multiple consecutive spaces with a single space
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    // Remove non-English letters and extra spaces
    const sanitizedValue = cleanedValue.replace(/[^a-zA-Z0-9\s,()-.]+/g, '');
    // Update the textbox value
    textBox.value = sanitizedValue;
}

// Allow AlphabetNumeric Only in PAN format
function allowPANNo(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    const sanitizedValue = cleanedValue.replace(/[^A-Za-z0-9]/g, '');
    textBox.value = sanitizedValue.toUpperCase();
}

// Numeric Only
function allowOnlyNumber(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    // Replace multiple consecutive spaces with a single space
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    // Remove non-English letters and extra spaces
    const sanitizedValue = cleanedValue.replace(/[^0-9]+/g, '');
    // Update the textbox value
    textBox.value = sanitizedValue;
}

// Numeric with Decimal Only
function allowNumberWithDecimal(event) {
    const textBox = event.target;
    const inputValue = textBox.value;
    // Replace multiple consecutive spaces with a single space
    const cleanedValue = inputValue.replace(/\s+/g, ' ');
    // Remove non-English letters and extra spaces
    const sanitizedValue = cleanedValue.replace(/[^0-9.]+/g, '');
    // Update the textbox value
    textBox.value = sanitizedValue;
}

//CHECK LATITUDE ISVALID
function validateLatitude(ths) {
    var Latitude = ths;
    var regpan = /^([6-9]|[1-2][0-9]|3[0-8])(\.\d+)?$/;

    if (regpan.test(Latitude)) {

    } else {

        swal.fire("Warning", "Latitude: " + Latitude + " is invalid.", "warning");
        document.getElementById("Latitude").value = "";
    }
}

// CHECK LONGITUDE ISVALID
function validateLongitude(ths) {
    var Longitude = ths;
    var regpan = /^(6[8-9]|[7-8][0-9]|9[0-8])(\.\d+)?$/;

    if (regpan.test(Longitude)) {

    } else {

        swal.fire("Warning", "Longitude : " + Longitude + " is invalid.", "warning");
        document.getElementById("Longitude").value = "";
    }
}

// CHECK Office Email ID ISVALID
function validateOfficeEmailId(ths) {
    var OfficeEmailId = ths;
    var regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

    if (regex.test(OfficeEmailId)) {

    } else {

        swal.fire("Warning", "Office Email ID : " + OfficeEmailId + " is invalid.", "warning");
        document.getElementById("OfficeEmailId").value = "";
    }
}

// CHECK Office Incharge Email ID ISVALID
function validateInchargeEmailId(ths) {
    var OfficeInchargeEmailID = ths;
    var regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

    if (regex.test(OfficeInchargeEmailID)) {

    } else {

        swal.fire("Warning", "IN-Charge Email ID : " + OfficeInchargeEmailID + " is invalid.", "warning");
        document.getElementById("OfficeInchargeEmailID").value = "";
    }
}

// CHECK Incharge MOBILE NUMBER ISVALID
function validateInchargeMobileNo(ths) {
    var MobileNo = ths;
    var regex = /^([0-9]{10,11})$/;

    if (regex.test(MobileNo)) {

    } else {

        swal.fire("Warning", "IN-Charge Mobile No.: " + MobileNo + " is invalid.", "warning");
        document.getElementById("OfficeInchargeMobileNo").value = "";
    }
}

// CHECK Incharge Office Landline Number ISVALID
function validateOfficeContactNo(ths) {
    var MobileNo = ths;
    var regex = /^([0-9]{10,11})$/;

    if (regex.test(MobileNo)) {

    } else {

        swal.fire("Warning", "Office Landline Number: " + MobileNo + " is invalid.", "warning");
        document.getElementById("OfficeContactNo").value = "";
    }
}

// CHECK PINCODE ISVALID
function validatePincode(ths) {
    var Pincode = ths;
    var regex = /^([0-9]{6})$/;

    if (regex.test(Pincode)) {

    } else {

        swal.fire("Warning", "Pin Code : " + Pincode + " is invalid.", "warning");
        document.getElementById("PinCode").value = "";
    }
}

// CHECK Bank Account ISVALID
function ValidateBankAccount(ths) {
    var BankAccount = ths;
    var regex = /^([0-9]{8,18})$/;

    if (regex.test(BankAccount)) {

    } else {

        swal.fire("Warning", "Bank Account Number : " + BankAccount + " is invalid.", "warning");
        document.getElementById("AccountNumber").value = "";
    }
}

function GetPayScale(ths, type) {
    if (type == 'FirstApp') {
        $("#FirstAppPayScaleId").empty();
        let payscaleList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/GetPayScaleByID",
            dataType: "json",
            data: { Id: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {

                        payscaleList += "<option value=" + v.PayScaleId + ">" + v.PayScaleNameEng + "</option>";


                    });
                }
                $("#FirstAppPayScaleId").html(payscaleList);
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
        $("#PayScaleId").empty();

        let payscaleList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/GetPayScaleByID",
            dataType: "json",
            data: { Id: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        payscaleList += "<option value=" + v.PayScaleId + ">" + v.PayScaleNameEng + "</option>";
                    });
                }
                $("#PayScaleId").html(payscaleList);
                if ($('#IsSameAppointment').is(':checked')) {
                    $('#PayScaleId').val($('#FirstAppPayScaleId').val());
                } else {
                    $('#PayScaleId').val(0);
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
}

//function GetGradePay(type) {

//}

//function GetLevel(type) {

//}



function BindGradePay(ths, type) {

    if (type == 'Present') {
        $("#Grad_PayId").empty();
        var payCommissionId = document.getElementById('Pay_Commission_Id').value;
        let gradepayList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetGradePaybyId",
            dataType: "json",
            data: { PayCommissionId: payCommissionId, PayScaleId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        gradepayList += "<option value=" + v.GradPayId + ">" + v.GradePay + "</option>";
                    });
                }
                $("#Grad_PayId").html(gradepayList);

                if ($('#IsSameAppointment').is(':checked')) {
                    $('#Grad_PayId').val($('#FirstAppGrad_PayId').val());
                } else {
                    $('#Grad_PayId').val(0);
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
    else {
        $("#FirstAppGrad_PayId").empty();
        var payCommissionId = document.getElementById('FirstAppPay_Commission_Id').value;
        let gradepayList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetGradePaybyId",
            dataType: "json",
            data: { PayCommissionId: payCommissionId, PayScaleId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        gradepayList += "<option value=" + v.GradPayId + ">" + v.GradePay + "</option>";
                    });
                }
                $("#FirstAppGrad_PayId").html(gradepayList);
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
function BindLevel(ths, type) {
    if (type == 'Present') {
        $("#LevelId").empty();
        var payCommissionId = document.getElementById('Pay_Commission_Id').value;
        let gradelevelList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetGradeLevelbyId",
            dataType: "json",
            data: { PayCommissionId: payCommissionId, PayScaleId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        gradelevelList += "<option value=" + v.GradeLevelId + ">" + v.GradeLevel + "</option>";
                    });
                }
                $("#LevelId").html(gradelevelList);

                if ($('#IsSameAppointment').is(':checked')) {
                    $('#LevelId').val($('#FirstAppLevelId').val());
                } else {
                    $('#LevelId').val(0);
                    BindBasicPay(0, type);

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
    else {
        $("#FirstAppLevelId").empty();
        var payCommissionId = document.getElementById('FirstAppPay_Commission_Id').value;
        let gradelevelList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetGradeLevelbyId",
            dataType: "json",
            data: { PayCommissionId: payCommissionId, PayScaleId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        gradelevelList += "<option value=" + v.GradeLevelId + ">" + v.GradeLevel + "</option>";
                    });
                }
                $("#FirstAppLevelId").html(gradelevelList);
                BindBasicPay(0, type);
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
function BindBasicPay(ths, type) {
    if (type == 'Present') {
        $("#BasicPayId").empty();

        let basicpayList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetBasicPaybyId",
            dataType: "json",
            data: { GradeLevelId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        basicpayList += "<option value=" + v.LevelBasicPayId + ">" + v.BasicPay + "</option>";
                    });
                }
                $("#BasicPayId").html(basicpayList);

                if ($('#IsSameAppointment').is(':checked')) {
                    $('#BasicPayId').val($('#FirstAppBasicPayId').val());
                } else {
                    $('#BasicPayId').val(0);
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
    else {
        $("#FirstAppBasicPayId").empty();
        let basicpayList = "<option value='0'>Select</option>";
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetBasicPaybyId",
            dataType: "json",
            data: { GradeLevelId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        basicpayList += "<option value=" + v.LevelBasicPayId + ">" + v.BasicPay + "</option>";
                    });
                }
                $("#FirstAppBasicPayId").html(basicpayList);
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



function BindPanelList(type) {
    if (type == 'Current') {
        $("PanelId").empty();

        let PanelList = "<option value='0'>Select</option>";

        let OISTypeId = document.getElementById('OISTypeId').value;
        let DesignationId = '0';
        if ($('#IsSameAppointment').is(':checked')) {
            DesignationId = document.getElementById('FirstAppDesignationId').value;
        } else {
            DesignationId = document.getElementById('DesignationId').value;
        }
        let SubjectId = document.getElementById('SubjectId').value;


        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetPanelList",
            dataType: "json",
            data: {
                OISTypeId: OISTypeId,
                DesignationId: DesignationId,
                SubjectId: SubjectId
            },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        PanelList += "<option value=" + v.Id + ">" + v.Name + "</option>";
                    });
                }
                $("#PanelId").html(PanelList);

                if ($('#IsSameAppointment').is(':checked')) {
                    $('#PanelId').val($('#FirstAppPanelId').val());
                } else {
                    $('#PanelId').val(0);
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
    else {
        $("FirstAppPanelId").empty();

        let FirstAppPanelList = "<option value='0'>Select</option>";
        let FirstAppOISTypeId = document.getElementById('FirstAppOISTypeId').value;
        let FirstAppDesignationId = document.getElementById('FirstAppDesignationId').value;
        let FirstAppSubjectId = document.getElementById('FirstAppSubjectId').value;
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetPanelList",
            dataType: "json",
            data: {
                OISTypeId: FirstAppOISTypeId,
                DesignationId: FirstAppDesignationId,
                SubjectId: FirstAppSubjectId
            },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        FirstAppPanelList += "<option value=" + v.Id + ">" + v.Name + "</option>";
                    });
                }
                $("#FirstAppPanelId").html(FirstAppPanelList);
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

function BindPanelListByDesignationSubject() {
        $("PanelId").empty();

        let PanelList = "<option value='0'>Select</option>";
        let OISTypeId = document.getElementById('CurrOISTypeId').value;
        let DesignationId = document.getElementById('DesignationId').value;
        let SubjectId = document.getElementById('SubjectId').value;
        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetPanelList",
            dataType: "json",
            data: {
                OISTypeId: OISTypeId,
                DesignationId: DesignationId,
                SubjectId: SubjectId
            },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        PanelList += "<option value=" + v.Id + ">" + v.Name + "</option>";
                    });
                }
                $("#PanelId").html(PanelList);

                if ($('#IsSameAppointment').is(':checked')) {
                    $('#PanelId').val($('#FirstAppPanelId').val());
                } else {
                    $('#PanelId').val(0);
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
function BindSubjectList(designationId) {

    $("SubjectId").empty();
    let SubjectList = "<option value='0'>Select</option>";


    $.ajax({
        type: "POST",
        url: "/DropDowns/GetSubjectMstByDesignation",
        dataType: "json",
        data: {
            DesignationId: designationId,
        },
        success: function (response) {
            if (response != null && response.length > 0) {
                $.each(response, function (i, v) {
                    SubjectList += "<option value=" + v.SubjectId + ">" + v.SubjectNameEng + "</option>";
                });
            }
            $("#SubjectId").html(SubjectList);
            //BindPanelList('Current');
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });

}

// Bind Designation by Class Id && Type Of Post Id && Designation Type Id
function BindDesignationList(type) {
    if (type == 'Current') {
        $("DesignationId").empty();
        //OISTypeId = document.getElementById('OISTypeId').value;
        //if (OISTypeId != '3') {
        //    //ClearSelection("#PanelId");

        //}
        emptySelect2Dropdown("#PanelId");

        let DesignationList = "<option value='0'>Select</option>";

        let EmployeeClassId = document.getElementById('EmployeeClassId').value;
        let TypeOfPostId = document.getElementById('TypeOfPostId').value;
        let DesignationTypeId = document.getElementById('DesignationTypeId').value;

        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetDesignationList",
            dataType: "json",
            data: {
                EmployeeClassId: EmployeeClassId,
                TypeOfPostId: TypeOfPostId,
                DesignationTypeId: DesignationTypeId
            },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        DesignationList += "<option value=" + v.Id + ">" + v.Name + "</option>";
                    });
                }
                $("#DesignationId").html(DesignationList);

                if ($('#IsSameAppointment').is(':checked')) {
                    $('#DesignationId').val($('#FirstAppDesignationId').val());
                } else {
                    $('#DesignationId').val(0);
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
    else {
        $("FirstAppDesignationId").empty();
        OISTypeId = document.getElementById('OISTypeId').value;
        if (OISTypeId != '3') {
            ClearSelection("#FirstAppPanelId");
        }
        let DesignationList = "<option value='0'>Select</option>";

        let EmployeeClassId = document.getElementById('FirstAppEmployeeClassId').value;
        let TypeOfPostId = document.getElementById('FirstAppTypeOfPostId').value;
        let DesignationTypeId = document.getElementById('FirstAppDesignationTypeId').value;

        $.ajax({
            type: "POST",
            url: "/EmployeeRegistration/GetDesignationList",
            dataType: "json",
            data: {
                EmployeeClassId: EmployeeClassId,
                TypeOfPostId: TypeOfPostId,
                DesignationTypeId: DesignationTypeId
            },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        DesignationList += "<option value=" + v.Id + ">" + v.Name + "</option>";
                    });
                }
                $("#FirstAppDesignationId").html(DesignationList);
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
function BindSubCasteList(CasteId) {
    $("SubCasteId").empty();

    let SubCasteList = "<option value='0'>Select</option>";
    $.ajax({
        type: "POST",
        url: "/EmployeeRegistration/GetSubCasteList",
        dataType: "json",
        data: {
            CasteId: CasteId
        },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    SubCasteList += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
            }

            $("#SubCasteId").html(SubCasteList);

        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function validatefirstappdepartment(val) {
    ClearSelection('#DeputationDepartmentId');

    if (val === '1') {
        ValidateDiv('Yes', 'dvfirstDepartmentName');
    }
    else if (val === '0' || val === '') {
        ValidateDiv('No', 'dvfirstDepartmentName');
    }
    else {
        ValidateDiv('No', 'dvfirstDepartmentName');
    }
}
function validatedepartment(val) {
    ClearSelection('#DeputationDepartmentId');
    if (val === '1') {
        ValidateDiv('Yes', 'dvDepartmentName');
    }
    else if (val === '0' || val === '') {
        ValidateDiv('No', 'dvDepartmentName');
    }
    else {
        ValidateDiv('No', 'dvDepartmentName');
    }
}

//Nominee & Qualification Event

$("#submitNominee-btn").on("click", function (e) {

    e.preventDefault();

    var errorMsg = "";
    errorMsg += validateField(NomineeName) ? "" : "error";
    errorMsg += validateField(NomineeRelation) ? "" : "error";
    errorMsg += validateField(NomineePercentage) ? "" : "error";
    if (errorMsg == "") {
        var formNominee = new FormData();
        //var uniqueId = $("#EmpUniqueId").val();
        var nomineeName = $("#NomineeName").val();
        var nomineeRelation = $("#NomineeRelation option:selected").text();
        var nomineeRelationId = $("#NomineeRelation").val();
        var nomineePercentage = $("#NomineePercentage").val();
        var isvalid = validateNumber('NomineePercentage', 'Percentage should be non-negetive value.');
        if (isvalid) { } else { return; }
        var isvalid = percentageControlTest('NomineePercentage', 'Percentage should be between 1 - 100 value.');
        if (isvalid) { } else { return; }

        formNominee = $("#dvNomineedetailsList").serializeArray();
        formNominee.push({ name: "NomineeName", value: (nomineeName) });
        formNominee.push({ name: "NomineeRelation", value: (nomineeRelation) });
        formNominee.push({ name: "NomineeRelationId", value: (nomineeRelationId) });
        formNominee.push({ name: "NomineePercentage", value: (nomineePercentage) });

        $.ajax({
            url: "/EmployeeRegistration/CheckNomineesDetails",
            type: 'POST',
            data: formNominee,
            success: function (response) {
                if (response === "Ok") {
                    $.ajax({
                        url: "/EmployeeRegistration/AddEmployeeNomineeDetails",
                        type: 'POST',
                        data: formNominee,
                        success: function (response) {

                            swal.fire("Success", "Employee Nominee Details Saved Successfully!", "success").then(function () {
                                var spn = $("#" + "NomineePercentage").closest('.form-group').find('.text-danger');
                                spn.text('');
                                $("#dvNomineedetailsList").html(response);
                                $("#NomineeName").val('');
                                // $("#NomineeRelation").val('');
                                ClearSelection("#NomineeRelation");
                                $("#NomineePercentage").val('');

                                // $("#dvNomineedetailsList").load(response);
                            });
                        },
                        error: function (response) {

                        }
                    });
                }
                else if (response === "Exceed") {
                    swal.fire("Warning", "The total percentage of nominees must not exceed 100%.", "warning");
                }
                else {
                    swal.fire("Warning", "Only 4 Nominees at a Time !", "warning");
                }
            },
            error: function (response) {

            }
        });



    }

});
function DeleteConfirmation(val) {
    if (val != '' && val != undefined) {
        showSwalConfirmation('Delete')
            .then((result) => {
                if (result === true) {

                    $.ajax({
                        url: "/EmployeeRegistration/RemoveNomineeDetails",
                        type: 'POST',
                        data: { NomineeId: val },
                        success: function (response) {
                            swal.fire("Success", "Employee Nominee Details Removed Successfully!", "success").then(function () {
                                //$("#dvNomineedetailsList").load(response);
                                $("#dvNomineedetailsList").html(response);
                            });
                        },
                        error: function (response) {

                        }
                    });

                }
            })
            .catch((error) => {
                console.error("Error:", error);
            });
    }
}

//Qualification Details

function ChangeResultType() {
    let ResultTypeId = document.getElementById("ResultType").value;
    document.getElementById("dvResultPercentage").style.display = "none";
    document.getElementById("dvResultGrade").style.display = "none";
    if (ResultTypeId === '1') {
        document.getElementById("dvResultPercentage").style.display = "block";
        clearValidation("Percentage");
    } else if (ResultTypeId === '2') {
        document.getElementById("dvResultGrade").style.display = "block";
        clearValidation("ResultGrade");
    }
}


$("#submitQualification-btn").on("click", function (e) {
    e.preventDefault();
    var errorMsg = "";
    errorMsg += validateField(QualificationId) ? "" : "error";
    errorMsg += validateField(Subject) ? "" : "error";
    errorMsg += validateField(UnivercityName) ? "" : "error";
    errorMsg += validateField(PassingYear) ? "" : "error";
    errorMsg += validateField(ResultType) ? "" : "error";

    let ResultTypeId = document.getElementById("ResultType").value;
    if (ResultTypeId == 1) {
        errorMsg += validateField(Percentage) ? "" : "error";
        clearValidation("ResultGrade");
    } else if (ResultTypeId == 2) {
        errorMsg += validateField(ResultGrade) ? "" : "error";
        clearValidation("Percentage");
    } else {
        clearValidation("Percentage");
        clearValidation("ResultGrade");
    }

    if (errorMsg == "") {
        var formQualification = new FormData();

        var qualificationCourseName = $("#QualificationId option:selected").text();
        var qualification = $("#QualificationId").val();
        var degreeDiploma = $("#Subject").val();
        var universityName = $("#UnivercityName").val();
        var passingYear = $("#PassingYear").val();
        let ResultType = $("#ResultType").val();
        var percentage = "";
        if (ResultType === "1") {
            percentage = $("#Percentage").val();
        } else if (ResultType === "2") {
            percentage = $("#ResultGrade").val();
        }

        //var percentage = $("#Percentage").val();

        //var isvalid = validateNumber('Percentage', 'Number should be a non-negetive value');
        //if (isvalid) { } else { return; }
        //isvalid = percentageControlTest('Percentage', 'Number should be between 1 to 100 value');
        //if (isvalid) { } else { return; }
        var isvalid = ValidteDecimalControl('PassingYear', 'Enter Proper Year ');
        if (isvalid) { } else { return; }

        if (isvalid) {
            formQualification = $("#dvQualification").serializeArray();
            formQualification.push({ name: "QualificationId", value: qualification });
            formQualification.push({ name: "QualificationCourseName", value: qualificationCourseName });
            formQualification.push({ name: "Subject", value: degreeDiploma });
            formQualification.push({ name: "UnivercityName", value: universityName });
            formQualification.push({ name: "PassingYear", value: passingYear });
            formQualification.push({ name: "Percentage", value: percentage });

            var operation = (this).outerText;
            if ((this).outerText == 'Add') {
                $.ajax({
                    url: "/EmployeeRegistration/CheckQualificationDetails",
                    type: 'POST',

                    success: function (response) {
                        if (response == true) {
                            $.ajax({
                                url: "/EmployeeRegistration/AddEmployeeQualificationDetails",
                                type: 'POST',
                                data: formQualification,
                                success: function (response) {
                                    swal.fire("Success", "Employee Qualification Details Saved Successfully!", "success").then(function () {
                                        SelectInitialValue("#QualificationId");
                                        $("#Subject").val('');
                                        $("#UnivercityName").val('');
                                        $("#PassingYear").val('');
                                        $("#Percentage").val('');
                                        // $("#dvQualificationdetailsList").load(response);
                                        $("#dvQualificationdetailsList").html(response);
                                        SelectInitialValue("#ResultType");
                                        SelectInitialValue("#resultGrade");
                                        document.getElementById("dvResultPercentage").style.display = "none";
                                        document.getElementById("dvResultGrade").style.display = "none";

                                    });
                                },
                                error: function (response) {

                                }
                            });

                        }
                        else {
                            swal.fire("Warning", "Only 10 Qualifications at a Time !", "warning");
                        }
                    },
                    error: function (response) {

                    }
                });

            }


        }
        else {
            return;
        }

    }

});

function DeleteQualificationConfirmation(val) {
    if (val != '' && val != undefined) {

        showSwalConfirmation('Delete')
            .then((result) => {
                if (result === true) {
                    $.ajax({
                        url: "/EmployeeRegistration/RemoveQualificationDetails",
                        type: 'POST',
                        data: { QualificationuniqueId: val },
                        success: function (response) {
                            swal.fire("Success", "Employee Qualification Details Removed Successfully!", "success").then(function () {
                                //$("#dvNomineedetailsList").load(response);
                                $("#dvQualificationdetailsList").html(response);
                            });
                        },
                        error: function (response) {

                        }
                    });
                }
            })
            .catch((error) => {
                console.error("Error:", error);
            });




    }

}
function validateNumber(control, controlText) {
    var controlValue = $("#" + control).val();
    if (!isNaN(controlValue)) {
        var valid = controlValue.search('-');
        if (valid >= 0) {
            var spn = $("#" + control).closest('.form-group').find('.text-danger');
            spn.text(controlText);
            return false;
        }
        else {
            return true;
        }
    }
    else {
        var spn = $("#" + control).closest('.form-group').find('.text-danger');
        spn.text(controlText);
        return false;
    }
}
function ValidateFromDateToDate() {

    let FromDate = document.getElementById("FromProvisionDate").value;
    let ToDate = document.getElementById("ToProvisionDate").value;

    if (FromDate != "" && ToDate != "") {

        if (!isValidDate(FromDate) || !isValidDate(ToDate)) {
            Swal.fire("Warning", "Invalid date format. Please enter a valid date", "warning");
        }
        else {
            var result = compareDates(FromDate, ToDate);
            if (!result) {
                Swal.fire("Warning", "Please Enter Valid Probation Period To Month.", "warning");
                document.getElementById("ToProvisionDate").value = ""
            }

        }
    }

}

//function validateJoiningDate(joiningDate) {
//    let dateOfBirth = document.getElementById("Dob").value;

//    // Create a Date object from the input value
//    let dob = new Date(dateOfBirth);

//    // Check if the date is valid
//    if (isNaN(dob.getTime())) {
//        Swal.fire("Warning", "Entered Date of Birth is Invalid.", "warning");
//        document.getElementById("JoiningDate").value = ""
//        return;
//    }
//    // Add 18 years to the date
//    dob.setFullYear(dob.getFullYear() + 18);

//    // Format the new date to a readable format (optional)
//    let options = { year: 'numeric', month: 'numeric', day: 'numeric' };
//    let newDate = dob.toLocaleDateString(undefined, options);

//    var result = compareDates(newDate, joiningDate);
//    if (!result) {
//        Swal.fire("Warning", "Your Date of Joining must be at least 18 years after your Date of Birth.", "warning");
//        document.getElementById("JoiningDate").value = ""
//    }
//}


function validateJoiningDate(joiningDateInput) {
    let dateOfBirth = document.getElementById("Dob").value;

    // Split the dateOfBirth from dd/MM/yyyy to extract day, month, year
    let dobParts = dateOfBirth.split("/");
    if (dobParts.length !== 3) {
        Swal.fire("Warning", "Entered Date of Birth format is invalid.", "warning");
        document.getElementById("JoiningDate").value = "";
        return;
    }

    let day = parseInt(dobParts[0]);
    let month = parseInt(dobParts[1]) - 1; // Month is 0-indexed in JavaScript
    let year = parseInt(dobParts[2]);

    // Create a Date object from the parsed values
    let dob = new Date(year, month, day);

    // Check if the date is valid
    if (isNaN(dob.getTime())) {
        Swal.fire("Warning", "Entered Date of Birth is Invalid.", "warning");
        document.getElementById("JoiningDate").value = "";
        return;
    }

    // Add 18 years to the date
    dob.setFullYear(dob.getFullYear() + 18);

    // Get the joining date input value and parse it from dd/MM/yyyy format

    let joiningDateParts = joiningDateInput.split("/");
    if (joiningDateParts.length !== 3) {
        Swal.fire("Warning", "Entered Date of Joining format is invalid.", "warning");
        document.getElementById("JoiningDate").value = "";
        return;
    }

    let joiningDay = parseInt(joiningDateParts[0]);
    let joiningMonth = parseInt(joiningDateParts[1]) - 1; // Month is 0-indexed
    let joiningYear = parseInt(joiningDateParts[2]);

    // Create a Date object for the joining date
    let joiningDate = new Date(joiningYear, joiningMonth, joiningDay);

    // Check if the joining date is valid
    if (isNaN(joiningDate.getTime())) {
        Swal.fire("Warning", "Entered Date of Joining is Invalid.", "warning");
        document.getElementById("JoiningDate").value = "";
        return;
    }

    // Compare dates
    if (joiningDate < dob) {
        Swal.fire("Warning", "Your Date of Joining must be at least 18 years after your Date of Birth.", "warning");
        document.getElementById("JoiningDate").value = "";
    }
}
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
