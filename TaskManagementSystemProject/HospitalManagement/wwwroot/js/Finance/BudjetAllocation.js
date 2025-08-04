var tblData = [];
$(document).ready(function () {
    $("#dvfileUpload").hide();
    $("#fieldDetails").hide();
    $("#btnSearch").click(function () {
        $("#dvfileUpload").hide();
        let _date = document.getElementById('hdnBudgetDate').value;
        var _ErrMsg = "";
        _ErrMsg += validateField(OISCode) ? "" : "error";
        _ErrMsg += validateField(BudgetAllocationTypeId) ? "" : "error";
        if (_ErrMsg == "") {
            let _code = $("#OISCode").val();
            let _id = $("#BudgetAllocationTypeId").val();
            if ($("#OISCode").val().length == 11) {
                var fdata = {
                    OISCode: _code,
                    BudgetAllocationTypeId: _id,
                    ExpensestDate: _date
                };
                $.ajax({
                    url: "/TrnBudgetAllocation/GetBudgetLedgerlist",
                    type: "GET",
                    data: fdata,
                    success: function (result) {
                        if (result != null) {
                            if (result.includes("<link")) {
                                $("#OISCode").prop("readonly", "readonly");
                                $("#BudgetAllocationTypeId").prop("disabled", true);
                                $("#dvtableData").html(result);
                                $("#dvBtnSave").show();
                                $("#fieldDetails").show();
                                if ($("#BudgetAllocationTypeId").val() !== 1) {
                                    $("#dvfileUpload").show();
                                }
                            }
                            else {
                                $("#OISCode").val('');
                                Swal.fire("Warning", result, "warning");
                            }
                        }
                    },
                    error: function (xhr, status, error) {
                        console.error("Error loading cost center data:", error);
                    }
                });
            }
            else {
                $("#OISCode").val('');
                Swal.fire("Warning", "Office Code length should be 11", "warning");
            }
        }
    });
    $("#btnSave").click(function () {
        var _ErrorMsg = "";
        _ErrorMsg += validateField(OISCode) ? "" : "error";
        _ErrorMsg += validateField(BudgetAllocationTypeId) ? "" : "error";
        //if ($("#BudgetAllocationTypeId").val() != 1) {
        //    _ErrorMsg += validateFileUpload(fuDemandDoc) ? "" : "error";
        //}
        if (_ErrorMsg === "") {
            showSwalConfirmation('Save')
                .then((result) => {
                    if (result === true) {
                        var rowCount = $("#tdBudgetAllocation tr").length;
                        tblData.length = 0;
                        for (var i = 1; i <= rowCount; i++) {
                            var vinputField = $(`#tdBudgetAllocation tr:nth-child(${i})`).find('input[type="text"]');
                            var vhf = $(`#tdBudgetAllocation tr:nth-child(${i})`).find('input[type="hidden"]');
                            if (vinputField.val() != 0) {
                                tblData.push({ ["LedgerId"]: vhf.val(), ["BudgetAmt"]: vinputField.val() });
                            }
                        }
                        var fdata = new FormData();
                        let _file = "";
                        if ($("#fuDemandDoc")[0].files.length > 0) {
                            _file = $("#fuDemandDoc")[0].files[0];
                        }
                        let _typeId = $("#BudgetAllocationTypeId").val();
                        let _oisCode = $("#OISCode").val();
                        fdata.append("BudgetAllocationTypeId", _typeId);
                        fdata.append("OISCode", _oisCode);
                        fdata.append("DemandDoument", _file);
                        fdata.append("mydata", JSON.stringify(tblData));
                        if (tblData.length > 0) {
                            $.ajax({
                                url: "/TrnBudgetAllocation/BudgetAllocation",
                                type: "POST",
                                data: fdata,
                                datatype: 'json',
                                processData: false,
                                contentType: false,
                                cache: false,
                                success: function (result) {
                                    if (result != null) {
                                        if (result == "OK") {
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
                        else { Swal.fire("Warning", "Allocate at least one amount in a ledger!", "warning"); }
                    }
                })
                .catch((error) => {
                    console.error("Error:", error);
                });
        }
    });
    $(".defile").change(function () {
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
    $(".getAmt").change(function () {
        var regex = new RegExp('^[a-zA-Z0-9]+$');
        var key = this.value;
        if (!regex.test(key)) {
            this.value = '';
        }
    });
});
function fngetTotalAmt() {
    let totoalAmt = 0;
    $(".counting").each(function () {
        totoalAmt += +$(this).val();
    });
    $("#txtTotalAmt").text(totoalAmt.toFixed(2));
}
function fngetTotalForUpdateBudget() {
    let totoalAmt = 0;
    $(".getUpdatedAmt").each(function () {
        totoalAmt += +$(this).val();
    });
    $("#txtBalanceAmt").text(totoalAmt.toFixed(2));
    if (totoalAmt === 0) {
        $("#btnsubmit").removeAttr('disabled');
    } else { $("#btnsubmit").attr('disabled', 'disabled'); }
}
function fnvalidateAmtfieldWithMinusPlus(ths) {
    const reg = /^[+-]?[0-9]+(\.[0-9]+)?$/;
    let j = "";
    var val = ths.value;
    j = ths.id;
    if (!reg.test(val)) {
        $('#' + j).val(0);
    }

}
function fnvalidateAmt(val, remainAmt) {
    const reg = /^[0-9]*$/;  ///^\d+(\.\d+)?$/;
    if (!reg.test(val.value)) {
        val.value = '0.00';
    } else { fncheckAmt(val.value, remainAmt, val.id); }
}
function fncheckAmt(val, remainAmt, txtid) {
    if (val > remainAmt) {
        let j = "";
        j = txtid;
        return $('#' + j).val(0.00);
    }
}