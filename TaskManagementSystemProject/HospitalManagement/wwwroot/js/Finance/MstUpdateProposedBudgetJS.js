var tblData = [];
var afilters = [];
$(document).ready(function () {
    let _date = document.getElementById("hdnDate").value;
    let _OfficeName = document.getElementById("hdnOfficeName").value;
    if (_date !== "") {
        var fdata = { ProposedBudgetDate: _date, OfficeName: _OfficeName };
        $.ajax({
            type: "GET",
            url: "/MstProposedBudget/GetProposedBudgetForUpdate",
            data: fdata,
            success: function (result) {
                if (result != null) {
                    if (result.includes("<link")) {
                        $("#dvUpdateProposedBudget").html(result);
                        $("#fieldProposedBudget").show();
                    }
                    else {
                        Swal.fire("Warning", result, "warning");
                    }
                }
            },
        });
    }

    $("#btnUpdate").click(function () {
        debugger;
        tblData.length = 0;
        var fdata = new FormData();
        let _BudgetDate = "";
        let _OfficeId = 0;
        _BudgetDate = document.getElementById("hdnDate").value;
        _OfficeId = document.getElementById("hdnOfficeId").value;
        if (_BudgetDate == "" || _OfficeId == 0) { Swal.fire("Warning", "Try Again", "warning"); }
        else {
            showSwalConfirmation('Update')
                .then((result) => {
                    if (result === true) {
                        var rowCount = $("#tdProposedBudget tr").length;
                        for (var i = 1; i <= rowCount; i++) {
                            var vinputField = $(`#tdProposedBudget tr:nth-child(${i})`).find('input[type="text"]');
                            if (vinputField.val() != "0") {
                                var vhf = $(`#tdProposedBudget tr:nth-child(${i})`).find('input[type="hidden"]');
                                var _proposedbudgetVal = vhf[0].value;
                                var _AllocateAmtVal = vhf[1].value;
                                var _LederIdVal = vhf[2].value;
                                var _ProposedId = vhf[3].value;
                                tblData.push({
                                    ["LedgerId"]: _LederIdVal,
                                    ["ProposedBudgetId"]: _ProposedId,
                                    ["ProposedBudgetAmt"]: _proposedbudgetVal,
                                    ["AllocateAmt"]: _AllocateAmtVal,
                                    ["UpdatedAmt"]: vinputField.val()
                                });
                            }
                        }
                        fdata.append("ProposedBudgetDate", _BudgetDate);
                        fdata.append("OfficeId", _OfficeId);
                        fdata.append("Mydata", JSON.stringify(tblData));
                        if (tblData.length > 0) {
                            $.ajax({
                                type: "POST",
                                url: "/MstProposedBudget/UpdateBudget",
                                data: fdata,
                                datatype: 'json',
                                processData: false,
                                contentType: false,
                                cache: false,
                                success: function (result) {
                                    if (result != null) {
                                        if (result == "OK") {
                                            AlertResponseMessg("Success", "Record Saved Successfully", "success");
                                        }
                                        else { Swal.fire("Warning", result, "warning"); }
                                    }
                                },
                            });
                        } else { Swal.fire("Warning", "something's wrong, please try again.", "warning"); }
                    }
                });
        }
    });
});
function fnValidateUpdatedAmt(val, txtid, AvailAmt) {
    const reg = /^[+-]?[0-9]+(\.[0-9]+)?$/;
    let j = "";
    j = txtid.id;
    if (!reg.test(val)) {
        $('#' + j).val(0);
    }
    else {
        const ctxtVal = val;
        if (ctxtVal.startsWith("-")) {
            let vNewValue = ctxtVal.slice(1);
            if (vNewValue > AvailAmt) { $('#' + j).val(0); }
        }
    }
}
function fngetTotalForUpdateBudget() {
    let totoalAmt = 0;
    $(".getUpdatedAmt").each(function () {
        totoalAmt += +$(this).val();
    });
    $("#txtBalanceAmt").text(totoalAmt.toFixed(2));
    if (totoalAmt === 0) {
        $("#btnUpdate").removeAttr('disabled');
    } else { $("#btnUpdate").attr('disabled', 'disabled'); }
}
function fngetTotalAmt() {
    let totoalAmt = 0;
    $(".counting").each(function () {
        totoalAmt += +$(this).val();
    });
    $("#txtTotalAmt").text(totoalAmt.toFixed(2));
}