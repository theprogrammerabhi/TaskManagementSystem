$(document).ready(function () {
    let _officeTypeId = document.getElementById('hdnOfficetypeId').value;
    let _districtId = document.getElementById('hdnDistrictId').value;
    let _sedOfficeCode = document.getElementById('hdnSEDOfficeCode').value;
    if (_officeTypeId > 0 && _officeTypeId == 10) {
        $("#DistrictId").val(_districtId);
        $("#DistrictId").prop("disabled", true);
    }
    //Search Noc Request.
    $("#btnSearch").click(function () {
        var _errorMsg = "";
        if (_officeTypeId == 10) {
            _errorMsg += validateField(DistrictId) ? "" : "error";
            if (_errorMsg == "") {
                $("#frmRequest").submit();
            }
        }
        else $("#frmRequest").submit();
    });
    //Save Record.
    $("#btnForward").click(function () {
        var tblData = fnBindHtmlTable();
        if (tblData.length == 0)
            Swal.fire("Warning", "Please select any Application", "warning");
        else {
            $("#fupOrderDoc").val(null);
            $("#txtRemark").val(null);
            if (parseInt(_officeTypeId) == 6 && _sedOfficeCode == "233203OSS06") {
                $('#modelRemark').modal('show');
            }
            else {
                fnSaveRequest();
            }
        }
    });
    //Save Record for SED level.
    $("#btnSedSave").click(function () {
        var _errorMsg = "";
        _errorMsg += validateField(txtRemark) ? "" : "error";
        _errorMsg += validateFileUpload(fupOrderDoc) ? "" : "error";
        if (_errorMsg === "") {
            fnSaveRequest();
        }
    });
    $('.validatefile').change(function () {
        if (this.files.length > 0) {
            var _data = this.files;
            if (_data[0].size >= 2 * 1024 * 1024) {
                alert("Document Size Should be less than 2MB");
                this.value = "";
                return;
            }
            if (_data[0].type !== "application/pdf") {
                this.value = "";
                alert('only pdf accepted');
                return;
            }
        }
    });
    //Select or Deselect table checkbox.
    $(document).on('change', '.chkAll', function () {
        var chkboxall = $(this).is(':checked');
        var rowCount = $("#tbNoc tr").length;
        for (var i = 1; i <= rowCount; i++) {
            $(`#tbNoc tr:nth-child(${i})`).find('input[type="checkbox"]').prop('checked', chkboxall);
        }
    });
    //Select or DeSelect Main Header by Row Check box.
    $(document).on('change', '.getRow', function () {
        if (this.checked == false) {
            $('#chkAll').prop('checked', false);
        }
        else {
            var rowCheckboxCount = $("#tbNoc .getRow");
            if (rowCheckboxCount.length === rowCheckboxCount.filter(':checked').length)
                $('#chkAll').prop('checked', true);
        }
    });
});
function fnBindHtmlTable() {
    var pickTable = [];
    var rowCount = $("#tbNoc tr").length;
    for (var i = 1; i <= rowCount; i++) {
        var vinputField = $(`#tbNoc tr:nth-child(${i})`).find('input[type="hidden"]');
        var cbk = $(`#tbNoc tr:nth-child(${i})`).find('input[type="checkbox"]');
        var IscheckedOrnot = cbk.prop('checked');
        if (IscheckedOrnot == true)
            pickTable.push({ ["CompassionId"]: vinputField[0].value, ["PrevEmpId"]: vinputField[1].value, ["WhoIsApplicant"]: IscheckedOrnot });
    }
    return pickTable;
}
function fnSaveRequest() {
    showSwalConfirmation('Save')
        .then((result) => {
            if (result === true) {
                let _doc = "";
                var tblData = fnBindHtmlTable();
                var fdata = new FormData();
                if ($("#fupOrderDoc")[0].files.length > 0) {
                    _doc = $("#fupOrderDoc")[0].files[0];
                }
                fdata.append("AuthorityRemark", $("#txtRemark").val());
                fdata.append("NocDocument", _doc);
                fdata.append("tableData", JSON.stringify(tblData));
                $.ajax({
                    url: "/CompassionNonRequest/SaveNocApplication",
                    type: "POST",
                    contentType: "application/json",
                    data: fdata,
                    contentType: false,
                    processData: false,
                    success: function (result) {
                        if (result != null) {
                            if (result == "Ok") {
                                swal.fire({
                                    title: "Success",
                                    text: "Record Saved Successfully",
                                    icon: "success",
                                    confirmButtonColor: "#3085d6",
                                    confirmButtonText: "Ok",
                                    allowOutsideClick: false
                                }).then((result) => {
                                    if (result.isConfirmed) {
                                        location.reload(true);
                                    }
                                });
                            }
                            else {
                                swal.fire({
                                    title: "Warning",
                                    text: result,
                                    icon: "warning",
                                    confirmButtonColor: "#3085d6",
                                    confirmButtonText: "Ok",
                                    allowOutsideClick: false
                                }).then((result) => {
                                    if (result.isConfirmed) {
                                        location.reload(true);
                                    }
                                });
                            }
                        }
                    }
                });
            }
        });
}
