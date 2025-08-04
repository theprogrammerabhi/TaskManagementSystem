var lstSelectedData = [];
var requestCheckbox = false;
function IsVisible(e) {
    return e.row.data.IsActive;
}
function slNoTemplate(cellElement, cellInfo) {
    var i;
    var shouldStop = false;

    var newRowIsAdded = cellInfo.component.option('newRowIsAdded');

    // start counting according to which page we're currently on
    var dataIndex = cellInfo.component.pageIndex() * cellInfo.component.pageSize();

    var rows = cellInfo.component.getVisibleRows();
    if (cellInfo.row.inserted) {
        cellElement.text((cellInfo.rowIndex + 1).toString());
        dataIndex++;
    } else {
        for (i = 0; !shouldStop && i < rows.length; i++) {
            if (rows[i].rowType === "data") {
                dataIndex++;
            }
            shouldStop = (rows[i].key === cellInfo.key);
        }
        //cellElement.text(dataIndex);

        // set the current row's # to the master row index
        cellElement.text(dataIndex);
    }
    if (newRowIsAdded) {
        //newRowIsAdded = false;
        cellInfo.component.option('newRowIsAdded', false);
        cellInfo.component.repaint();
    }

}
function onInitNewRow(e) {
    //newRowIsAdded = true;
    //currentGridInstance = e.component.instance();
    e.component.option('newRowIsAdded', true);
}


function RefreshGrid() {
    let element = document.getElementById("SankulDataGrid");
    let instance = DevExpress.ui.dxDataGrid.getInstance(element);
    instance.refresh();
}

function ViewSchoolData(sc) {
    $.ajax({
        type: "POST",
        url: "/Sankul/ViewSchoolInfo",
        data: { UdiceCode: sc },
        success: function (response) {
            if (response != null) {
                $("#viewModel").find(".modal-body").html(response);
                $('#viewModel').modal('show');
            }
            else {
                swal("Sorry", "Please try after sometime.", "error");
            }
        },
        failure: function () {
            swal("Sorry", "Please try after sometime.", "error");
        },
        error: function () {
            swal("Sorry", "Please try after sometime.", "error");
        }
    });
}

function AddDScData() {
    debugger;
    if (requestCheckbox == true) {
        debugger;
        var fdata = new FormData();
        var fileInput = $('#fileDisplay')[0];
        var file = fileInput.files[0];
        fdata.append("FileToUpload", file);

        //const formData = new FormData(document.forms.item(0));
        //let file = $('#FileName').prop("files")[0];
        //formData.append('file', file);
        var RequestOrderNO = $("#txtRequestOrderNO").val();
        var RequestOrderDate = $("#txtRequestOrderDate").val();
        var RequestDocument = document.querySelector('#fileDisplay').files[0];//$("#fileDisplay").val();
        var DocumentType = $('#ddlDocumentType').find(":selected").val();
        fdata.append("FileInfo.RequestId", RequestOrderNO);
        fdata.append("FileInfo.DocumentType", DocumentType);
        //fdata.append("FileInfo.RequestDate".RequestOrderDate);
        var gridInstance = $("#SankulDataGrid");
        var ddlFinancialYear = $('#ddlFinancialYear').find(":selected").val();
        var errormsg = "";

        errormsg += validateField(ddlDocumentType) ? "" : "error";
        errormsg += validateField(txtRequestOrderNO) ? "" : "error";
        errormsg += validateField(txtRequestOrderDate) ? "" : "error";
        errormsg += validateFileUpload(fileDisplay) ? "" : "error";
        if (errormsg === "") {
            let SankulData = {
                lstSelectedData
            };
            var attListArray = [];
            var dataArray = [{
                RequestOrderNO: RequestOrderNO,
                RequestOrderDate: RequestOrderDate,
                RequestDocument: RequestDocument,
                ddlFinancialYear: ddlFinancialYear
            }];
            attListArray = lstSelectedData;
            const myJSON = JSON.stringify(lstSelectedData);
            Swal.fire({
                //title: "Are you sure?",
                //text: "Do you want to Send Sankul Request?",
                //type: "warning",
                //showCancelButton: true,
                //icon: "warning",
                //confirmButtonColor: "#3085D6",
                //cancelButtonColor: "#d33",
                //confirmButtonText: "Yes",
                //closeOnConfirm: false
                title: "Are you sure?",
                type: "warning",
                text: "Do you want to Send Sankul Request?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085D6",
                cancelButtonColor: "#d33",
            }).then((result) => {
                if (result.value == true) {
                    $.ajax({
                        url: "/Sankul/AddSankulPermanentRequest?lstPSR=" + JSON.stringify([lstSelectedData]).replace("[", "").replace("]", "") + "&data=" + JSON.stringify(dataArray),
                        // contenttype: "application/json; charset=utf-8",
                        datatype: 'json',
                        type: 'post',
                        data: fdata,
                        processData: false,
                        contentType: false,
                        success: function (result) {
                            if (result == "Ok") {
                                debugger;
                                swal.fire("Success", "Request Sent Successfully", "success");
                                Swal.fire({
                                    title: 'Success',
                                    text: "Request Sent Successfully",
                                    icon: 'success',
                                    /*showCancelButton: true,*/
                                    confirmButtonText: 'OK',
                                    allowOutsideClick: false
                                    /*cancelButtonText: 'No, cancel!'*/
                                }).then((result) => {
                                    if (result.isConfirmed) {
                                        window.location.reload();
                                    }
                                });
                                //window.location.reload();
                                //.href = '@Url.Action("SankulRequest", "Sankul")';
                                //RefreshGrid();
                            }
                            else if (result == "false") {
                                Swal.fire({
                                    text: "All fields are mandatory?",
                                    type: "warning",
                                    showCancelButton: false,
                                    confirmButtonColor: "#DD6B55",
                                    confirmButtonText: "OK",
                                    closeOnConfirm: true
                                });
                                $("#RequestModel").modal("show");
                            }
                            else { swal.fire("Warning", "Try Again", "warning"); ("#RequestModel").modal("show"); }
                        },
                        error: function (errormessage) {
                            alert(errormessage.responseText);
                        }

                    });
                }
            });
        }
        else { $("#RequestModel").modal("show"); }
    }
    else {
        Swal.fire({
            text: "Please select Confirmation Checkbox.",
            type: "warning",
            showCancelButton: false,
            confirmButtonColor: "#DD6B55",
            confirmButtonText: "OK",
            closeOnConfirm: true
        }).then((result) => {
            //$('#modalbody').html(data);
            $("#RequestModel").modal("show");
        });
    }
}

//function onRowClick(e) {
//    lstSelectedData = [];
//    var row = e.selectedRowsData;
//    if (row.length > 0) {
//        lstSelectedData.push(row);
//        // $("#requesttoHO").attr("disabled", false);
//    }
//    else {
//        lstSelectedData = [];
//        //  $("#requesttoHO").attr("disabled", true);
//    }
//    console.log(row);
//}
function onHeaderCheckboxClick(e) {
    requestCheckbox = true;
    let element = document.getElementById("SankulDataGrid");
    let instance = DevExpress.ui.dxDataGrid.getInstance(element);
    var dataSource = instance.option("dataSource");
    if (e.value == true) {
        $.each($('input'), function (i, val) {
            if ($(this).attr("type") == "hidden") {
                $(this).closest('.checkbox').addClass("dx-checkbox-checked").trigger('change');
                $(this).val(e.value).trigger('change');
                $(this).closest('.dx-checkbox').trigger('click');

            }
        });
    }
    else {
        $.each($('input'), function (i, val) {
            if ($(this).attr("type") == "hidden") {
                $(this).closest('.checkbox').removeClass("dx-checkbox-checked").trigger('change');
                $(this).val(e.value).trigger('change');
                $(this).closest('.dx-checkbox').trigger('click');
            }
        });
    }
}
function onRowClick(e, data) {
    //FinalData = [];
    var row = data.selectedRowsData;
    if (e.value) {
        lstSelectedData.push(data);
        //$("#requesttoHO").attr("disabled", false);
        requestCheckbox = true;
    }
    else {
        lstSelectedData.pop(data);
        //("#requesttoHO").attr("disabled", true);
        requestCheckbox = false;
    }
    // console.log(row);
}
function show(input) {
    if (input.files && input.files[0]) {
        var filerdr = new FileReader();
        filerdr.onload = function (e) {
            $('#_img').attr('src', e.target.result);
        }
        filerdr.readAsDataURL(input.files[0]);
    }
}
function Add() {
    var IsActive = false;
    if ($('#IsActive').is(':checked'))
        IsActive = true;
    else
        IsActive = false;

    var IsMarkSankul = false;
    if ($('#IsMarkSankul').is(':checked'))
        IsMarkSankul = true;
    else
        IsMarkSankul = false;
    if (IsMarkSankul) {
        if (IsActive) {
            Swal.fire({
                text: "Do you want to Save record?",
                type: "warning",
                showCancelButton: true,
                confirmButtonColor: "#DD6B55",
                confirmButtonText: "Yes",
                closeOnConfirm: false
            }).then((result) => {
                if (result.value == true) {
                    var StateId = $('#ddlState').find(":selected").val();
                    var DivisionId = $('#ddlDivision').find(":selected").val();
                    var DistrictId = $('#ddlDistrict').find(":selected").val();
                    var BlockId = $('#ddlBlock').find(":selected").val();
                    var SchoolId = arrItems[0].SchoolId;
                    var BoardName = arrItems[0].BoardName;
                    if (SchoolId == 0)
                        SchoolId = $("#hdnSchoolId").val();


                    var SankulCode = $('#SankulCode').val();
                    var EffectiveDate = "2023-01-10";//$("#EffectiveDate").val();
                    var IsActive = $("#IsActive").val();
                    var IpAddress = $("#IpAddress").val();
                    var RequestOrderNO = $("#RequestOrderDate").val();
                    var RequestOrderDate = $("#RequestOrderDate").val();
                    var RequestDocument = $("#RequestDocument").val();


                    ////var RequestDocument = $("#RequestDocument").val("document");
                    //var IsDCSVerifiedBeforeApproval = $("#IsDCSVerifiedBeforeApproval").val();
                    //var DCSVerifiedBeforeApprovalBy = $("#DCSVerifiedBeforeApprovalBy").val();
                    //var DCSVerifiedBeforeApprovalOn = $("#DCSVerifiedBeforeApprovalOn").val();
                    //var DCSVerifiedBeforeApprovalIP = $("#DCSVerifiedBeforeApprovalIP").val();
                    //var RejectRemark = $("#RejectRemark").val();
                    //var ApproveorRejectBy = $("#ApproveorRejectBy").val();
                    //var ApproveorRejectOn = $("#ApproveorRejectOn").val();
                    //var OTPMobileNo = $("#OTPMobileNo").val();
                    //var OTPNo = $("#OTPNo").val();
                    //var IsDCSVerifiedAfterApproval = $("#IsDCSVerifiedAfterApproval").val();
                    //var DCSVerifiedAfterApprovalBy = $("#DCSVerifiedAfterApprovalBy").val();
                    //var DCSVerifiedAfterApprovalIP = $("#DCSVerifiedAfterApprovalIP").val();
                    //var DCSVerifiedAfterApprovalOn = $("#DCSVerifiedAfterApprovalOn").val();
                    //var ApproveorRejectIP = $("#ApproveorRejectIP").val();
                    let SanObj = {
                        StateId: StateId,
                        DivisionId: DivisionId,
                        DistrictId: DistrictId,
                        BlockId: BlockId,
                        SchoolId: SchoolId,
                        IsMarkSankul: IsMarkSankul,
                        SankulCode: SankulCode,
                        EffectiveDate: EffectiveDate,
                        IsActive: IsActive,
                        IpAddress: IpAddress,
                        RequestOrderNO,
                        RequestDocument,
                        RequestOrderDate,
                        BoardName: BoardName
                    };
                    var form = $('#form1');
                    var actionUrl = form.attr('action');
                    $("#divSankulRequestGrid").css("display", "block");
                    $.ajax({
                        url: actionUrl,
                        data: SanObj,
                        type: "POST",
                        //contentType: "application/json;charset=utf-8",
                        dataType: "json",
                        success: function (result) {
                            if (result == "Ok") {
                                $("#divSankulRequest").css("display", "none");
                                $("#select2-txtUdiseSearch-container").removeAttr("disabled");
                                $("#select2-txtUdiseSearch-container").prop("disabled", false);
                                $("#txtUdiseSearch").prop("disabled", false);
                                window.location.reload();
                            } else if (result == "false") {
                                Swal.fire({
                                    text: "All fields are mandatory?",
                                    type: "warning",
                                    showCancelButton: false,
                                    confirmButtonColor: "#DD6B55",
                                    confirmButtonText: "OK",
                                    closeOnConfirm: true
                                });
                            } else {
                                Swal.fire({
                                    text: "Record Already Exists.",
                                    type: "warning",
                                    showCancelButton: false,
                                    confirmButtonColor: "#DD6B55",
                                    confirmButtonText: "OK",
                                    closeOnConfirm: true
                                });
                            }
                        },
                        error: function (errormessage) {
                            alert(errormessage.responseText);
                        }

                    });
                }
            });

        }
        else {
            Swal.fire({
                text: "Please check IsActive",
                type: "warning",
                showCancelButton: false,
                confirmButtonColor: "#DD6B55",
                confirmButtonText: "OK",
                closeOnConfirm: true
            });
        }

    }
    else {
        Swal.fire({
            text: "Please check Mark as a Sankul",
            type: "warning",
            showCancelButton: false,
            confirmButtonColor: "#DD6B55",
            confirmButtonText: "OK",
            closeOnConfirm: true
        });
    }
}
function CheckedChangeForDsc(confirmCheck) {
    if ($(confirmCheck).is(':checked')) {
        // $("#btnGetDsc").attr("disabled", false);
        requestCheckbox = true;
    }
    else {
        // $("#btnGetDsc").attr("disabled", true);
        requestCheckbox = false;
    }
}

var _validFileExtensions = [".jpg", ".jpeg", ".png", ".pdf"];
function ValidateSingleInput(oInput) {

    if (oInput.type == "file") {
        var sFileName = oInput.value;
        if (sFileName.length > 0) {
            var fsize = sFileName.size;

            if (fsize > 1048576) //do something if file size more than 1 mb (1048576)
            {
                Swal.fire({
                    text: "Invalid File Size. 1 mb allowed",
                    type: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#DD6B55",
                    confirmButtonText: "OK",
                    closeOnConfirm: false
                });

            }
            var blnValid = false;
            for (var j = 0; j < _validFileExtensions.length; j++) {
                var sCurExtension = _validFileExtensions[j];
                if (sFileName.substr(sFileName.length - sCurExtension.length, sCurExtension.length).toLowerCase() == sCurExtension.toLowerCase()) {
                    blnValid = true;
                    break;
                }
            }
            if (!blnValid) {
                //alert("Sorry, " + sFileName + " is invalid, allowed extensions are: " + _validFileExtensions.join(", "));
                Swal.fire({
                    text: "Sorry, " + sFileName + " is invalid, allowed extensions are: " + _validFileExtensions.join(", "),
                    type: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#DD6B55",
                    confirmButtonText: "OK",
                    closeOnConfirm: false
                });
                oInput.value = "";
                return false;
            }
        }
    }

    return true;
}

// Comment  by Bhanu on 09/02/2024 due to Dropdown show on Sweet alert.
//$(function () {
//    $('select').select2().on('select2:open', function () {
//        $('.select2-search__field').attr('maxlength', 11);
//    });

//$("#btnGetDsc").attr("disabled", true);

//document.getElementById("searchbox").addEventListener("search", function (event) {
//    $(".resultingarticles").empty();
//});
//});


function UdiseSchoolData(sc) {
    $.ajax({
        type: "POST",
        url: "/Sankul/ViewSchoolInfo",
        data: { UdiceCode: sc },
        success: function (response) {
            if (response != null) {

                $("#viewModel").find(".modal-body").html(response);
                $('#viewModel').modal('show');
                swal("");
            }
            else {
                swal("Sorry", "Please try after sometime.", "error");
            }

        },
        failure: function () {
            swal("Sorry", "Please try after sometime.", "error");
        },
        error: function () {
            swal("Sorry", "Please try after sometime.", "error");
        }
    });
}
