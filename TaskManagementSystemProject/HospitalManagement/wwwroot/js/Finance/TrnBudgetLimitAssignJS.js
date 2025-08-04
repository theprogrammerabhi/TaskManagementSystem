$(document).ready(function () {
    $("#dvBtnSave").hide();
    $("#OIStypeId").find('option[value=3]').remove();
    $("#btnSearch").click(function () {
        var fdata = new FormData();
        var _errorMsg = "";
        _errorMsg += validateField(txtFromDate) ? "" : "error";
        _errorMsg += validateField(txtToDate) ? "" : "error";
        _errorMsg += validateField(OIStypeId) ? "" : "error";
        _errorMsg += validateField(OfficeTypeId) ? "" : "error";
        _errorMsg += validateField(BudgetAllocationTypeId) ? "" : "error";
        if (_errorMsg === "") {
            let _fromDate = $("#txtFromDate").val() || '@DateTime.Now.ToString("yyyy-MM-dd")';
            let _toDate = $("#txtToDate").val() || '@DateTime.Now.ToString("yyyy-MM-dd")';
            let _OistypeId = $("#OIStypeId").val() || 0;
            let _OfficetypeId = $("#OfficeTypeId").val() || 0
            let _AllocationType = $('#BudgetAllocationTypeId').val() || 0;
            fdata.append("FromDate", _fromDate);
            fdata.append("ToDate", _toDate);
            fdata.append("OIStypeId", _OistypeId);
            fdata.append("OfficetypeId", _OfficetypeId);
            fdata.append("BudgetAllocationTypeId", _AllocationType);
            $.ajax({
                url: "/TrnBudgetLimitAssign/BindBudgetAllocationData",
                type: "post",
                data: fdata,
                datatype: 'json',
                contentType: false,
                processData: false,
                success: function (result) {
                    if (result != null) {
                        if (result === "NotFound") {
                            swal.fire("Warning", "Record Not Found", "warning");
                        }
                        else if (result === "NotOk") {
                            swal.fire("Warning", "Something is Wrong,Please try Again!", "warning");
                        }
                        else {
                            $("#txtFromDate").attr("disabled", true)
                            $("#txtToDate").attr("disabled", true)
                            $("#OIStypeId").prop('disabled', true);
                            $("#OfficeTypeId").prop('disabled', true);
                            $("#BudgetAllocationType").prop('disabled', true);
                            $("#dvBtnSave").show();
                            $("#dvlimitAssigntable").html(result);
                        }
                    }
                },
                error: function (xhr, status, error) {
                    console.error("Error loading data:", error);
                }
            });
        }
    });
    $("#btnSave").click(function () {
        tblData.length = 0;
        showSwalConfirmation('Save')
            .then((result) => {
                if (result === true) {
                    tblData = fnBindHtmlTable();
                    var fdata = new FormData();
                    fdata.append("OfficeTypeId", $("#OfficeTypeId").val());
                    fdata.append("BudgetAllocationTypeId", $('#BudgetAllocationTypeId').val());
                    fdata.append("FromDate", $("#txtFromDate").val());
                    fdata.append("ToDate", $("#txtToDate").val());
                    fdata.append("OIStypeId", $("#OIStypeId").val());
                    fdata.append("tbldata", JSON.stringify(tblData));

                    if (tblData.length == 0) {
                        Swal.fire("Warning", "Please select any one office", "warning");
                        return;
                    } else {
                        $.ajax({
                            url: "/TrnBudgetLimitAssign/SaveBudgetLimit",
                            type: "POST",
                            contentType: "application/json",
                            data: fdata,
                            contentType: false,
                            processData: false,
                            success: function (response) {
                                if (response != null) {
                                    if (response == "Ok") {
                                        tblData.length = 0;
                                        showSuccessAlertAndReload("Record Saved Successfully", "success");
                                    }
                                    else { showSuccessAlertAndReload(response, "warning"); }
                                }
                            },
                            error: function (xhr, status, error) {
                                alert("There was an error processing your request.");
                            }
                        });
                    }
                }
            });
    });
    //Select or Deselect table checkbox.
    $(document).on('change', '.chkAll', function () {
        var chkboxall = $(this).is(':checked');
        var rowCount = $("#tblData tr").length;
        for (var i = 1; i <= rowCount; i++) {
            $(`#tblData tr:nth-child(${i})`).find('input[type="checkbox"]').prop('checked', chkboxall);
        }
    });
    //Select or DeSelect Main Header by Row Check box.
    $(document).on('change', '.getRow', function () {
        if (this.checked == false) {
            $('#chkAll').prop('checked', false);
        }
        else {
            var rowCheckboxCount = $("#tblData .getRow");
            if (rowCheckboxCount.length === rowCheckboxCount.filter(':checked').length)
                $('#chkAll').prop('checked', true);
        }
    });
});
function showSuccessAlertAndReload(message, ic) {
    Swal.fire({
        title: "Success",
        text: message,
        icon: ic,
        confirmButtonColor: "#3085d6",
        confirmButtonText: "Ok",
        allowOutsideClick: false
    }).then((result) => {
        if (result.isConfirmed) {
            location.reload(true);
        }
    });
}
function fnBindHtmlTable() {
    var pickTable = [];
    var rowCount = $("#tblData tr").length;
    for (var i = 1; i <= rowCount; i++) {
        var vinputField = $(`#tblData tr:nth-child(${i})`).find('input[type="hidden"]');
        /*var vhf = $(`#tblData tr:nth-child(${i})`).find('span');*/
        var cbk = $(`#tblData tr:nth-child(${i})`).find('input[type="checkbox"]');
        var IscheckedOrnot = cbk.prop('checked');
        if (IscheckedOrnot == true)
            pickTable.push({ ["OfficeId"]: vinputField[0].value, ["OISCode"]: vinputField[1].value, ["LimitAssignTotalAmt"]: vinputField[4].value, ["LimitAssignIsActive"]: IscheckedOrnot, ["OfficeTypeName"]: vinputField[1].value, ["OfficeName"]: vinputField[2].value });
    }
    return pickTable;
}