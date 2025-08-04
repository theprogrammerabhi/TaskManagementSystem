function BindWorkGroupByFinancialYear() {
    let finYear = document.getElementById("ddlFinancialYear").value;

    var WorkGroupList = "<option value=''>Select</option>";
    $.ajax({
        type: "GET",
        url: "/ProjectInstallmentCreate/BindWorkGroupByFinancialYear",
        dataType: "json",
        data: { financialYear: finYear },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    WorkGroupList += "<option value=" + v.WorkGroupId + ">" + v.WorkGroupEng + "</option>";
                });
            }
            $("#ddlProjectGroup").html(WorkGroupList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindProjectNoByFinancialYear_WorkGroupId() {
    let finYear = document.getElementById("ddlFinancialYear").value;
    let workGrpId = document.getElementById("ddlProjectGroup").value;

    var projectNoList = "<option value=''>Select</option>";
    $.ajax({
        type: "GET",
        url: "/ProjectInstallmentCreate/GetProjectNoByFinYear_WorkGroupId",
        dataType: "json",
        data: { financialYear: finYear, workGroupId: workGrpId },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    projectNoList += "<option value=" + v.ProjectId + ">" + v.ProjectNo + "</option>";
                });
            }
            $("#ddlProjectNumber").html(projectNoList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindProjectLocationWorkCategoryInstallNoBy_ProjectId() {
    var projId = document.getElementById("ddlProjectNumber").value;

    if (projId) {
        $.ajax({
            type: 'GET',
            url: '/ProjectInstallmentCreate/GetProjectLocationWorkCategoryInstallNoBy_ProjectId',
            datatype: 'json',
            data: { projectId: projId },
            success: function (response) {
                $('#ddlInstallmentLocationOfficeId').empty().append('<option value="">Select</option>');
                $('#ddlProjectCategory').empty().append('<option value="">Select</option>');

                // Populate Location dropdown
                $.each(response.LocationsList, function (index, item) {
                    $('#ddlInstallmentLocationOfficeId').append('<option value="' + item.ProjectLocationOfficeId + '">' + item.OfficeNameEng + '</option>');
                });

                // Populate Work Category dropdown
                $.each(response.WorkCategoriesList, function (index, item) {
                    $('#ddlProjectCategory').append('<option value="' + item.WorkCategoryId + '">' + item.WorkCategoryEng + '</option>');
                });

                document.getElementById("txtProjectCost").value = parseFloat(response.AmtInfoList[0].ProjectCostAmt).toFixed(2);
                document.getElementById("hdnProjectCostAmt").value = parseFloat(response.AmtInfoList[0].ProjectCostAmt).toFixed(2);
            },
            error: function () {
            }
        });
    } else {
        // Clear the dropdowns if no project is selected
        $('#ddlInstallmentLocationOfficeId').empty().append('<option value="">Select</option>');
        $('#ddlProjectCategory').empty().append('<option value="">Select</option>');
    }
}

function BindInstallmentNoByProjectIdLocationId() {
    let projId = document.getElementById("ddlProjectNumber").value;
    let locationOfficeId = document.getElementById("ddlInstallmentLocationOfficeId").value;

    var InstallmentNoList = "<option value=''>Select</option>";
    $.ajax({
        type: "GET",
        url: "/ProjectInstallmentCreate/GetInstallmentNoByProjectIdLocationOfficeId",
        dataType: "json",
        data: { ProjectId: projId, locationOfficeID: locationOfficeId },
        success: function (response) {
            if (response != null) {
                $.each(response.InstallmentNosList, function (i, v) {
                    InstallmentNoList += "<option value=" + v.InstallmentNumber + ">" + v.InstallmentNameEng + "</option>";
                });

                document.getElementById("txtAvailableAmt").value = parseFloat(response.AvailableAmtsList[0].AvailableAmt).toFixed(2);
                document.getElementById("hdnAvailableAmt").value = parseFloat(response.AvailableAmtsList[0].AvailableAmt).toFixed(2);
            }
            $("#ddlInstallmentNo").html(InstallmentNoList);
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function BindWorkSubCategoryByProjectIdWorkCategoryId() {
    let projId = document.getElementById("ddlProjectNumber").value;
    let workCatId = document.getElementById("ddlProjectCategory").value;

    var workSubCatList = "";
    $.ajax({
        type: "GET",
        url: "/ProjectInstallmentCreate/GetWorkSubCategoryByProjectIdWorkCategoryId",
        dataType: "json",
        data: { ProjectId: projId, WorkCategoryId: workCatId },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    workSubCatList += "<option value=" + v.WorkSubCategoryId + ">" + v.WorkSubCategoryEng + "</option>";
                });
            }
            $("#ddlWorkName").html(workSubCatList);
            document.getElementById('ddlWorkName').loadOptions();
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function StoreWorkSubCatIdsComaSeperated() {
    const selectElement = document.getElementById('ddlWorkName');
    const selectedOptions = selectElement.selectedOptions;
    const selectedIds = Array.from(selectedOptions).map(option => option.value);
    const commaSeparatedIds = selectedIds.join(',');

    document.getElementById("hdnWorkSubCategoryIdComaSeperated").value = commaSeparatedIds;
}

function CalculateInstallmentAmount() {
    var percent = parseFloat(document.getElementById("ddlInstallmentPercent").value);
    var availableAmt = parseFloat(document.getElementById("hdnAvailableAmt").value);

    if (!isNaN(percent) && !isNaN(availableAmt)) {
        var installmentAmt = (availableAmt * percent) / 100;

        var remainingAmt = availableAmt - installmentAmt;

        document.getElementById("hdnInstallmentAmt").value = installmentAmt.toFixed(2);
        document.getElementById("hdnRemainingAmount").value = remainingAmt.toFixed(2);

        document.getElementById("txtInstallmentAmount").value = installmentAmt.toFixed(2);
        document.getElementById("txtRemainingAmt").value = remainingAmt.toFixed(2);

        document.getElementById("hdnInstallmentPercentage").value = percent.toFixed(2);
    } else {
        document.getElementById("hdnInstallmentAmt").value = "";
        document.getElementById("hdnRemainingAmount").value = "";

        document.getElementById("txtInstallmentAmount").value = "";
        document.getElementById("txtRemainingAmt").value = "";

        document.getElementById("hdnInstallmentPercentage").value = percent.toFixed(2);
    }
}

function validatePage() {
    let errormsg = "";
    errormsg += validateField(ddlFinancialYear) ? "" : "error";
    errormsg += validateField(ddlProjectGroup) ? "" : "error";
    errormsg += validateField(ddlProjectNumber) ? "" : "error";
    errormsg += validateField(ddlInstallmentLocationOfficeId) ? "" : "error";
    errormsg += validateField(txtInstallmentOrderNo) ? "" : "error";
    errormsg += validateField(txtOrderDate) ? "" : "error";
    errormsg += validateField(ddlProjectCategory) ? "" : "error";
    errormsg += validateField(ddlWorkName) ? "" : "error";
    errormsg += validateField(ddlInstallmentNo) ? "" : "error";
    errormsg += validateField(ddlInstallmentPercent) ? "" : "error";

    return errormsg;
}

$('#btnSave').click(function () {
    let errormsg = validatePage();
    if (errormsg === "") {
        Swal.fire({
            title: "Are you sure?",
            type: "warning",
            text: "You want to save record ?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm"
        }).then((result) => {
            if (result.isConfirmed) {
                $("#FormCreate").submit();
            }
        }).catch((error) => {
            console.error("Error:", error);
        });
    }
});

function validatePageEdit() {
    let errormsg = "";
    errormsg += validateField(txtInstallmentOrderNo) ? "" : "error";
    errormsg += validateField(txtOrderDate) ? "" : "error";
    errormsg += validateField(ddlWorkName) ? "" : "error";
    errormsg += validateField(ddlInstallmentPercent) ? "" : "error";

    return errormsg;
}

$('#btnUpdate').click(function () {
    let errormsg = validatePageEdit();
    if (errormsg === "") {
        Swal.fire({
            title: "Are you sure?",
            type: "warning",
            text: "You want to update record ?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm"
        }).then((result) => {
            if (result.isConfirmed) {
                $("#FormUpdate").submit();
            }
        }).catch((error) => {
            console.error("Error:", error);
        });
    }
});