var tblData = [];
var afilters = [];
$(document).ready(function () {
    let _date = ""; let _OfficeId = 0; let _OfficeName = "";
    _date = document.getElementById("hdnBudgetDate").value;
    _OfficeId = document.getElementById("hdnOfficeId").value;
    _OfficeName = document.getElementById("hdnOfficeName").value;
    if (_date !== "") {
        var fdata = {
            ProposedBudgetDate: _date,
            OfficeName: _OfficeName
        };
        $.ajax({
            type: "GET",
            url: "/MstProposedBudget/GetBudgetHead",
            data: fdata,
            success: function (result) {
                if (result != null) {
                    if (result == "NotFound") {
                        Swal.fire("Warning", "Record Not Found", "warning");
                    }
                    else {
                        $("#dvtable").html(result);
                        $("#fieldProposedBudget").show();
                    }
                }
            },
        });
    } else { Swal.fire("Warning", "Try Again", "warning"); }

    $("#btnSubmit").click(function () {
        var fdata = new FormData();
        tblData.length = 0;
        if (_date == "" || _OfficeId == 0) {
            Swal.fire("Warning", "Try Again", "warning");
        }
        else {
            showSwalConfirmation('Save')
                .then((result) => {
                    if (result === true) {
                        var rowCount = $("#tdProposedBudget tr").length;
                        for (var i = 1; i <= rowCount; i++) {
                            var vinputField = $(`#tdProposedBudget tr:nth-child(${i})`).find('input[type="text"]');
                            if (vinputField.val() > 0) {
                                var vhf = $(`#tdProposedBudget tr:nth-child(${i})`).find('input[type="hidden"]');
                                var vhfvalue = vhf.val();
                                tblData.push({ ["LedgerId"]: vhfvalue, ["ProposedBudgetAmt"]: vinputField.val() });
                            }
                        }
                        fdata.append("ProposedBudgetDate", _date);
                        fdata.append("OfficeId", _OfficeId);
                        fdata.append("Mydata", JSON.stringify(tblData));
                        if (tblData.length > 0) {
                            $.ajax({
                                type: "POST",
                                url: "/MstProposedBudget/SaveBudget",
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
                        }
                        else { Swal.fire("Warning", "something is wrong, please try again.", "warning"); }
                    }
                }).catch((error) => {
                    console.error("Error:", error);
                });
        }
    });
});
function fngetTotalAmt() {
    let totoalAmt = 0;
    $(".counting").each(function () {
        totoalAmt += +$(this).val();
    });
    $("#txtTotalAmt").text(totoalAmt);
}
function fnvalidateAmt(yt, id) {
    const reg = /^\d+(\.\d+)?$/;
    if (!reg.test(yt)) {
        let j = "";
        j = id.id;
        $('#' + j).val(0);
    }
}