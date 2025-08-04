var tblData = [];
$(document).ready(function () {
    $("#btnSearch").click(function () {
        var _ErrorMsg = "";
        _ErrorMsg += validateField(DDOCode) ? "" : "error";
        _ErrorMsg += validateField(FromDate) ? "" : "error";
        _ErrorMsg += validateField(ToDate) ? "" : "error";
        _ErrorMsg += validateField(BudgetAllocTypeId) ? "" : "error";
        if (_ErrorMsg == "") {
            $("#frmUpdateBudget").submit();
        }
    });
    $("#btnUpdate").click(function () {
        showSwalConfirmation('Update')
            .then((result) => {
                if (result === true) {
                    var _rowCount = $("#tdBudgetAllocation tr").length;
                    tblData.length = 0;
                    for (var i = 1; i <= _rowCount; i++) {
                        var vinputField = $(`#tdBudgetAllocation tr:nth-child(${i})`).find('input[type="text"]');
                        if (vinputField.val() != 0) {
                            var vhf = $(`#tdBudgetAllocation tr:nth-child(${i})`).find('input[type="hidden"]');
                            tblData.push({ ["LedgerId"]: vhf[0].value, ["BudgetAllocationId"]: vhf[1].value, ["CorrectionInAmt"]: vinputField.val() });
                        }
                    }
                    if (tblData.length === 0) {
                        Swal.fire("Warning", "Update at least one amount in a ledger!", "warning");
                        return;
                    }
                    else {
                        var fdata = new FormData();
                        fdata.append("tblData", JSON.stringify(tblData));
                        fdata.append("FromDate", $("#FromDate").val());
                        fdata.append("ToDate", $("#ToDate").val());
                        fdata.append("DDOCode", $("#DDOCode").val());
                        fdata.append("BudgetAllocTypeId", $("#BudgetAllocTypeId").val());
                        $.ajax({
                            url: "/TrnUpdateBudgetAllocation/UpdateBudgetAllocation",
                            type: "POST",
                            data: fdata,
                            datatype: 'json',
                            processData: false,
                            contentType: false,
                            cache: false,
                            success: function (result) {
                                if (result != null) {
                                    if (result == "Ok") {
                                        swal.fire({
                                            title: "Success",
                                            text: "Amount Updated Successfully",
                                            icon: "success",
                                            confirmButtonColor: "#3085d6",
                                            confirmButtonText: "Ok",
                                            allowOutsideClick: false
                                        }).then((result) => {
                                            if (result.isConfirmed) {
                                                location.reload(true);
                                            }
                                        })
                                    }
                                    else { swal.fire("Warning", result, "warning"); }
                                }
                            },
                            error: function (xhr, status, error) {
                                console.error("Error loading cost center data:", error);
                            }
                        });
                    }
                }
            });
    });
    $(".getAmt").change(function () {
        var regex = new RegExp('^[a-zA-Z0-9]+$');
        var key = this.value;
        if (!regex.test(key)) {
            this.value = '';
        }
    });
});
function fnvalidateAmt(val, remainAmt) {
    const reg = /^\d+(\.\d+)?$/;
    if (!reg.test(val.value)) {
        val.value = '';
    }
    else {
        if (val.value > remainAmt) {
            val.value = '';
        }
    }
}