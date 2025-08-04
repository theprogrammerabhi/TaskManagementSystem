
var requestCheckbox = false;
$(document).ready(function () {
    let SessionOfficetypeId = 0;
    let SessionDivisionId = 0;
    let SessionDistrictId = 0;
    SessionOfficetypeId = document.getElementById("hdnOfficeTypeId").value
    SessionDivisionId = document.getElementById("hdnDivisionId").value
    SessionDistrictId = document.getElementById("hdnDistrictId").value
    if (SessionOfficetypeId != "0") {
        if (SessionOfficetypeId == "10") {
            if (DivisionId != "0") {
                var selectedValuediv = SessionDivisionId;
                document.getElementById("DivisionId").value = selectedValuediv;
                $("#DivisionId").val(SessionDivisionId);
                $("#DivisionId").select2()
                    .removeClass('form-select')
                    .addClass('form-select');
                $("#DivisionId").attr("disabled", true);
                var selectedValuedist = SessionDistrictId;
                OnChangeBindDistrict(selectedValuediv, selectedValuedist);
                document.getElementById("DivisionId").disabled = true;
                document.getElementById("DistrictId").disabled = true;

            }//By Default Set Oistype 3 for Sankul.
            $("#OIStypeId").val(3);
            $("#OIStypeId").select2()
                .removeClass('form-select')
                .addClass('form-select');
            fnHideSchool(3);
        }
        else {
            $("#OIStypeId").val(1);
            $("#OIStypeId").select2()
                .removeClass('form-select')
                .addClass('form-select');
            fnHideSchool(1);
            $("#OIStypeId").attr("disabled", true);
        }
    }
    $(".datepicker01").datepicker({
        format: "dd/mm/yyyy",
        changeMonth: true,
        changeYear: true,
        orientation: "auto",
        autoclose: true
    }).datepicker("setDate", new Date());

    $("#btnsubmit").click(async function (event) {
        event.preventDefault();
        var errormsg = "";
        errormsg += validateField(OfficetypeId) ? "" : "error";
        errormsg += validateField(DivisionId) ? "" : "error";
        errormsg += validateField(DistrictId) ? "" : "error";
        errormsg += validateField(BlockId) ? "" : "error";
        errormsg += validateField(FinancialYear) ? "" : "error";
        errormsg += validateField(txtDDOOfficeNameEng) ? "" : "error";
        errormsg += validateField(txtDDOOfficeCode) ? "" : "error";
        var vOIStype = $("#OIStypeId").val();
        if ($("#OIStypeId").val() != "") {
            if ($("#OIStypeId").val() == "3") { // Add Changes By akash
                errormsg += validateField(SchoolId) ? "" : "error";
                //errormsg += validateField(OfficeNameEng) ? "" : "error";
                //errormsg += validateField(OfficeCode) ? "" : "error";
            }
            //else {
            //    errormsg += validateField(txtDDOOfficeNameEng) ? "" : "error";
            //    errormsg += validateField(txtDDOOfficeCode) ? "" : "error";
            //}
            if (errormsg === "") {
                try {
                    AddDScData();
                } catch (error) {
                    console.error('Error in AJAX request:', error);
                }
            }
        }
    });
});
function fnGetDDOCode(id) {
    $("#txtDDOOfficeCode").val('');
    clearValidation('txtDDOOfficeCode');
    var OIS_typeId = $("#OIStypeId").val();
    if (id != "" && OIS_typeId == "1") {
        $.ajax({
            url: "/Registration/GetPaymentCode",
            datatype: 'json',
            // data: { BlockId: id },
            type: 'post',
            success: function (response) {
                if (response != null) {
                    if (response != "NotOk") {
                        $("#txtDDOOfficeCode").val(response);
                    }
                }
            },
            error: function (errormessage) {
                alert(errormessage.responseText);
            }

        });
    }
}
function OnChangeBindDistrict(ths, selected) {
    let districtList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindDistrict",
        dataType: "json",
        data: { divisionId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    districtList += "<option value=" + v.DistrictId + ">" + v.DistrictNameEng + '- (' + v.DistrictCode + ')' + "</option>";
                });
            }
            $("#DistrictId").html(districtList);
            $("#DistrictId").val(selected);
            BindBlock(selected); BindJilaPanchayat(selected); BindAssembly(selected);
        },
        failure: function () {
            // Handle failure here
        },
        error: function () {
            // Handle error here
        }
    });
}
function fnBindSchoollist(ths) {
    var GetBlockId = ths;
    var schoolist = "<option value=''>Select</option>";
    $.ajax({
        url: "/Registration/BindSchoollist",
        datatype: 'json',
        data: { BlockId: GetBlockId },
        type: 'post',
        success: function (response) {
            if (response != null) {
                if (response != "NotFound") {
                    $.each(response, function (i, v) {
                        schoolist += "<option value=" + v.SchoolId + ">" + v.SchoolName + "</option>";
                    });
                    $("#SchoolId").html(schoolist);
                } else {
                    schoolist = "<option value=''>No Recod Found</option>";
                    $("#SchoolId").html(schoolist);
                }
            }
        },
        error: function (errormessage) {
            alert(errormessage.responseText);
        }

    });
}
function FillSchoolDetails(ths) {
    debugger;
    var OfficeName = "Na";
    var selectedItemText = $("#SchoolId option:selected").text();
    var str = selectedItemText.split('- (');
    if (str[1].endsWith(')')) {
        str = str[1].slice(0, -1); // Remove the last character
    }
    fnClearVal();
    $.ajax({
        type: "POST",
        url: "/Registration/ViewSchoolInfo",
        data: { UdiceCode: str },
        success: function (response) {
            if (typeof response == 'object' || response !== null) {

                var result = JSON.parse(response);

                OfficeName = (result[0].BlockNameEng + ", " + "Principal, " + result[0].SchoolNameEng);
                $("#txtDDOOfficeNameEng").val(OfficeName);
                $("#txtDDOOfficeNameEng").attr("readonly", true);
                $("#txtDDOOfficeCode").val(result[0].NewSankulCode);
            }
            else {
                Swal.fire("Sorry", "Please try after sometime.", "error");
            }
        },
        failure: function () {
            Swal.fire("Sorry", "Please try after sometime.", "error");
        },
        error: function () {
            Swal.fire("Sorry", "Please try after sometime.", "error");
        }
    });
}
function NumberOnly() {
    var charCode = event.keyCode;
    if ((charCode > 47 && charCode < 58))
        return true;
    else
        return false;
}
function CallRequestPopup() {
    $.ajax({
        url: "/Registration/ShowRequestModel",
        datatype: 'json',
        type: 'post',
        success: function (result) {
            $('#modalbody').html(result);
            $("#RequestModel").modal("show");
        },
        error: function (errormessage) {
            alert(errormessage.responseText);
        }

    });

}
function previewFile() {
    $('#FileToUpload').text('');
    var file = document.querySelector('#fileDisplay').files[0];
    if (file != null && file != "") {
        var CheckExtension = $('input[type=file]').val();
        var myext = CheckExtension.split(".");
        if (myext[1] == "pdf" || myext[1] == "PDF") {
            var url = "file:///" + $('input[type=file]').val() + "#toolbar=0&navpanes=0&scrollbar=0";
            var preview = document.querySelector('#docIframe');

            const fileSizeInMB = file.size / (1024 * 1024);
            if (fileSizeInMB > 2) {
                $('input[type=file]').val('');
                $('#FileToUpload').text('File size should not be more than 2 Mb.');
                return;
            }
            var reader = new FileReader();
            if (file) {
                reader.readAsDataURL(file);
            } else {
                preview.src = "";
            }
            reader.onloadend = function () {
                preview.src = reader.result;
            }
            $("#RequestFileModel").modal("show");
        } else {
            $('#FileToUpload').text('Upload PDF file only.');
            $('input[type=file]').val('');
        }
    }
}
// function AddDScData() {
//     var Messages = "";
//     var OfficeNameEngval = "";
//     var OfficeNameHinval = "";
//     var OfficeCodeval = "";
//     var OfficetypeIdval = $("#OfficetypeId").val();
//     var DivisionIdval = $("#DivisionId").val();
//     var DistrictIdval = $("#DistrictId").val();
//     var BlockIdval = $("#BlockId").val();
//     var SchoolIdval = $("#SchoolId").val();
//     var vOistypeId = $("#OIStypeId").val();
//     if (vOistypeId == "3") {
//         OfficeNameEngval = $("#OfficeNameEng").val();
//         OfficeNameHinval = $("#OfficeNameHin").val();
//         OfficeCodeval = $("#OfficeCode").val();
//     } else {
//         OfficeNameEngval = $("#txtDDOOfficeNameEng").val();
//         OfficeNameHinval = $("#txtDDOOfficeNameHin").val();
//         OfficeCodeval = $("#txtDDOOfficeCode").val();
//     }
//     var AddressLine1val = $("#AddressLine1").val();
//     var PinCodeval = $("#PinCode").val();
//     var OfficeContactNoval = $("#OfficeContactNo").val();
//     var OfficeEmailIdval = $("#OfficeEmailId").val();
//     // var EffectiveDateval = $("#EffectiveDate").val();
//     var FinancialYearval = $("#FinancialYear").val();
//     var IsActiveval = $("#IsActive").val();
//     var BankTypeIdval = $("#BankTypeId").val();
//     var IFCSCodeIdval = $("#IFCSCodeId").val();
//     var BankIDval = $("#BankID").val();
//     var AccountNumberval = $("#AccountNumber").val();
//     var Latitudeval = $("#Latitude").val();
//     var Longitudeval = $("#Longitude").val();
//     var OfficeInchargeUniqueIdval = $("#OfficeInchargeUniqueId").val();
//     var OfficeInchargeNameval = $("#OfficeInchargeName").val();
//     var OfficeInchargeMobileNoval = $("#OfficeInchargeMobileNo").val();
//     var OfficeInchargeEmailIDval = $("#OfficeInchargeEmailID").val();
//     var AddressLine2val = $("#AddressLine2").val();
//     var sankulinfo = [{
//         OfficetypeIdval: OfficetypeIdval,
//         DivisionIdval: DivisionIdval,
//         DistrictIdval: DistrictIdval,
//         BlockIdval: BlockIdval,
//         SchoolIdval: SchoolIdval,
//         OfficeNameEngval: OfficeNameEngval,
//         OfficeNameHinval: OfficeNameHinval,
//         OfficeCodeval: OfficeCodeval,
//         AddressLine1val: AddressLine1val,
//         PinCodeval: PinCodeval,
//         OfficeContactNoval: OfficeContactNoval,
//         OfficeEmailIdval: OfficeEmailIdval,
//         // EffectiveDateval: EffectiveDateval,
//         FinancialYearval: FinancialYearval,
//         IsActiveval: IsActiveval,
//         BankTypeIdval: BankTypeIdval,
//         IFCSCodeIdval: IFCSCodeIdval,
//         BankIDval: BankIDval,
//         AccountNumberval: AccountNumberval,
//         Latitudeval: Latitudeval,
//         Longitudeval: Longitudeval,
//         OfficeInchargeUniqueIdval: OfficeInchargeUniqueIdval,
//         OfficeInchargeNameval: OfficeInchargeNameval,
//         OfficeInchargeMobileNoval: OfficeInchargeMobileNoval,
//         OfficeInchargeEmailIDval: OfficeInchargeEmailIDval,
//         AddressLine2val: AddressLine2val,
//         vOistypeId: vOistypeId
//     }];
//     //Order Details
//     var fdata = new FormData();
//     var fileInput = null;
//     var file = null;
//     if ($('#fileDisplay').val() != null) {
//         fileInput = $('#fileDisplay')[0];
//         file = fileInput.files[0];
//     } fdata.append("FileToUpload", file);
//     var RequestOrderNO = $("#txtRequestOrderNO").val();
//     var RequestOrderDate = $("#txtRequestOrderDate").val();
//     var RequestDocument = null;
//     if ($('#fileDisplay').val() != null)
//         RequestDocument = document.querySelector('#fileDisplay').files[0];
//     var DocumentType = $('#ddlDocumentType').find(":selected").val();
//     fdata.append("FileInfo.RequestId", RequestOrderNO);
//     fdata.append("FileInfo.DocumentType", DocumentType);
//     var errormsg = "";
//     if ($("#ddlDocumentType").val() != null) {
//         errormsg += validateField(ddlDocumentType) ? "" : "error";
//         errormsg += validateField(txtRequestOrderNO) ? "" : "error";
//         errormsg += validateField(txtRequestOrderDate) ? "" : "error";
//         errormsg += validateFileUpload(fileDisplay) ? "" : "error";
//     }
//     if (errormsg === "") {
//         var dataArray = [{
//             RequestOrderNO: RequestOrderNO,
//             RequestOrderDate: RequestOrderDate,
//             RequestDocument: RequestDocument,
//         }];
//         if (vOistypeId != null) {
//             if (vOistypeId == "1")
//                 Messages = "Do you want to Save this Record?"
//             else Messages = "Do you want to Send Sankul Request?"
//         }
//         Swal.fire({
//             title: "Are you sure?",
//             type: "warning",
//             text: Messages,
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonColor: "#3085D6",
//             cancelButtonColor: "#d33",
//         }).then((result) => {
//             if (result.value == true) {
//                 $.ajax({
//                     url: "/Registration/CreateSankul?SankulInfo=" + JSON.stringify(sankulinfo) + "&data=" + JSON.stringify(dataArray),
//                     datatype: 'json',
//                     type: 'post',
//                     data: fdata,
//                     processData: false,
//                     contentType: false,
//                     success: function (result) {
//                         if (result == "AlreadyGenerate") swal.fire("Warning", "Request Already Generated", "warning");
//                         else if (result == "BelongtoAnother") swal.fire("Warning", "Sankul Code Already Exist", "warning");
//                         else if (result == "OK") {
//                             Swal.fire({
//                                 title: 'Success',
//                                 text: "Request Sent Successfully",
//                                 icon: 'success',
//                                 /*showCancelButton: true,*/
//                                 confirmButtonText: 'OK',
//                                 allowOutsideClick: false
//                                 /*cancelButtonText: 'No, cancel!'*/
//                             }).then((result) => {
//                                 if (result.isConfirmed) {
//                                     window.location.reload();
//                                 }
//                             });
//                             //window.location.reload();
//                             //.href = '@Url.Action("SankulRequest", "Sankul")';
//                             //RefreshGrid();
//                         }
//                         else if (result == "false") {
//                             Swal.fire({
//                                 text: "All fields are mandatory?",
//                                 type: "warning",
//                                 showCancelButton: false,
//                                 confirmButtonColor: "#DD6B55",
//                                 confirmButtonText: "OK",
//                                 closeOnConfirm: true
//                             });
//                             $("#RequestModel").modal("show");
//                         }
//                         else { swal.fire("Warning", "Try Again", "warning"); ("#RequestModel").modal("show"); }
//                     },
//                     error: function (errormessage) {
//                         alert(errormessage.responseText);
//                     }

//                 });
//             }
//         });
//     }
//     else { $("#RequestModel").modal("show"); }
// }
function CheckedChangeForDsc(confirmCheck) {
    if ($(confirmCheck).is(':checked')) {
        $("#btnGetDsc").attr("disabled", false);
        requestCheckbox = true;
    }
    else {
        $("#btnGetDsc").attr("disabled", true);
        requestCheckbox = false;
    }
}
//Added on 05-09-2024 by bhanu.
function fnHideSchool(ths) {
    $("#OfficeNameEng").val('');
    $("#OfficeCode").val('');
    ths = 4; //add by akash
    if (ths == "3") {
        $("#dvHideSchool").show();
        $("#fieldIncharge").show();
        $("#fieldBank").show();
        $("#fieldGeoGraphical").show();
        $("#divAddress1").show();
        $("#divAddress2").show();
        $("#divPincode").show();
        $("#divContactno").show();
        $("#divEmailid").show();
        $("#divSankulNameEng").show();
        $("#divSankulNameHin").show();
        $("#divSankulCode").show();
        $("#divDDOCode").hide();
        $("#divDDONameEng").hide();
        $("#divDDONameHin").hide();
    }
    else {
        $("#fieldIncharge").hide();
        $("#fieldBank").hide();
        $("#fieldGeoGraphical").hide();
        $("#divAddress1").hide();
        $("#divAddress2").hide();
        $("#divPincode").hide();
        $("#divContactno").hide();
        $("#divEmailid").hide();
        $("#divSankulNameEng").hide();
        $("#divSankulNameHin").hide();
        $("#divSankulCode").hide();
        $("#divDDOCode").show();
        $("#divDDONameEng").show();
    }
    $("#BlockId").select2()
        .removeClass('form-select')
        .addClass('form-select');
    $("#BlockId").val(null);
    ClearSelection("#BlockId");
}
function getInchargeDetails() {
    var id = document.getElementById("OfficeInchargeUniqueId").value;
    var districtid = document.getElementById("DistrictId").value;
    $("#OfficeInchargeName").val("");
    $("#OfficeInchargeEmailID").val("");
    $("#OfficeInchargeMobileNo").val("");
    clearValidation("OfficeInchargeName");
    clearValidation("OfficeInchargeEmailID");
    clearValidation("OfficeInchargeMobileNo");
    if (districtid != "") {
        if (id != "") {
            $.ajax({
                type: "POST",
                url: "/SchoolRegistration/GetEmployeeDetails",
                data: { DistrictId: districtid, EmpUniqueId: id },
                success: function (response) {
                    if (response != null) {
                        if (response.Messg == "OK") {
                            var GetData = response.vData;
                            $("#OfficeInchargeName").val(GetData[0].FirstName);
                            $("#OfficeInchargeEmailID").val(GetData[0].Email);
                            $("#OfficeInchargeMobileNo").val(GetData[0].MobileNo);
                        } else {
                            swal.fire("Warning", response.Messg, "warning");
                            $("#OfficeInchargeName").val("");
                            $("#OfficeInchargeEmailID").val("");
                            $("#OfficeInchargeMobileNo").val("");
                        }
                    }
                },
                failure: function () {
                    swal.fire("Sorry", "Please try after sometime.", "error");
                    $("#OfficeInchargeUniqueId").val("");
                },
                error: function () {
                    swal.fire("Sorry", "Please try after sometime.", "error");
                    $("#OfficeInchargeUniqueId").val("");
                }
            });
        }
    }
    else {
        swal.fire("warning", "Please select district first.", "warning");
        $("#OfficeInchargeUniqueId").val("");
        $("#OfficeInchargeName").val("");
        $("#OfficeInchargeEmailID").val("");
        $("#OfficeInchargeMobileNo").val("");
    }
}
function fnClearVal() {
    clearValidation('OfficeNameEng');
    clearValidation('OfficeNameHin');
    clearValidation('AddressLine1');
    clearValidation('AddressLine2');
    clearValidation('PinCode');
    clearValidation('OfficeContactNo');
    clearValidation('OfficeEmailId');
    clearValidation('Latitude');
    clearValidation('Longitude');
    clearValidation('OfficeInchargeUniqueId');
    clearValidation('OfficeInchargeName');
    clearValidation('OfficeInchargeMobileNo');
    clearValidation('OfficeInchargeEmailID');
    clearValidation('OfficeCode');

    $("#OfficeNameEng").val();
    $("#OfficeNameHin").val();
    $("#AddressLine1").val();
    $("#AddressLine2").val();
    $("#PinCode").val();
    $("#OfficeContactNo").val();
    $("#OfficeEmailId").val();
    $("#Latitude").val();
    $("#Longitude").val();
    $("#OfficeInchargeUniqueId").val();
    $("#OfficeInchargeName").val();
    $("#OfficeInchargeMobileNo").val();
    $("#OfficeInchargeEmailID").val();
    $("#OfficeCode").val();
}
//new DSC Method created by Bhanu on 24-12-24
function AddDScData() {
    let OfficeNameEngval = "";
    let OfficeCodeval = "";
    let OfficetypeIdval = $("#OfficetypeId").val();
    let DivisionIdval = $("#DivisionId").val();
    let DistrictIdval = $("#DistrictId").val();
    let BlockIdval = $("#BlockId").val();
    let SchoolIdval = $("#SchoolId").val();
    let vOistypeId = $("#OIStypeId").val();
    OfficeNameEngval = $("#txtDDOOfficeNameEng").val();
    OfficeCodeval = $("#txtDDOOfficeCode").val();
    let FinancialYearval = $("#FinancialYear").val();
    var IsActiveval = $("#IsActive").val();

    // Create a FormData object
    var formData = new FormData();

    // Append data to FormData
    formData.append("OfficetypeId", OfficetypeIdval);
    formData.append("DivisionId", DivisionIdval);
    formData.append("DistrictId", DistrictIdval);
    formData.append("BlockId", BlockIdval);
    formData.append("SchoolId", SchoolIdval);
    formData.append("OfficeNameEng", OfficeNameEngval);
    formData.append("OfficeCode", OfficeCodeval);
    formData.append("FinancialYear", FinancialYearval);
    formData.append("IsActive", IsActiveval);
    formData.append("OIStypeId", vOistypeId);
    showSwalConfirmation('Save')
        .then((result) => {
            if (result === true) {
                $.ajax({
                    url: "/Registration/CreateSankul",
                    type: "POST",  // Use POST method
                    data: formData,
                    processData: false,  // Prevent jQuery from automatically converting the data
                    contentType: false,  // Let the browser set the correct content-type for form-data
                    success: function (result) {
                        if (result != null) {
                            if (result == "Ok") {
                                Swal.fire({
                                    title: 'Success',
                                    text: "Sankul Created Successfully",
                                    /*text: "Request Sent Successfully",*/
                                    icon: 'success',
                                    confirmButtonText: 'OK',
                                    allowOutsideClick: false
                                }).then((result) => {
                                    if (result.isConfirmed) {
                                        window.location.reload();
                                    }
                                });
                            }
                            else {
                                Swal.fire("Warning", result, "warning");
                            }
                        }
                    },
                    error: function (errormessage) {
                        alert(errormessage.responseText);
                    }
                });
            }
        });
}
// Note : Is file m Updated js code h Or Previouse Code Page pr hi Commented h
