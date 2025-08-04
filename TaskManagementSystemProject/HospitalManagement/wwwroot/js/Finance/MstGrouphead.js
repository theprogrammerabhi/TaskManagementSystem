$(document).ready(function () {
    $("#btnsubmit").click(async function (event) {
        debugger
        event.preventDefault();
        var errormsg = "";
        errormsg += validateField(GroupHeadId) ? "" : "error";
        errormsg += validateField(GroupNameEng) ? "" : "error";
        errormsg += validateField(GroupNameHindi) ? "" : "error";
        errormsg += validateField(GroupCode) ? "" : "error";
        errormsg += validateField(IsClosingBalanceForward) ? "" : "error";
        //errormsg += validateField(IsBudgetAffected) ? "" : "error";
        errormsg += validateField(GroupOrderNumber1) ? "" : "error";

        if (errormsg === "") {
            try {
                ConfirmationAlert();
            } catch (error) {
                console.error('Error in AJAX request:', error);
            }
        }
    });
    $("#btnEdit").click(async function (event) {

        event.preventDefault();
        var errormsg = "";
        errormsg += validateField(GroupHeadId) ? "" : "error";
        errormsg += validateField(GroupNameEng) ? "" : "error";
        errormsg += validateField(GroupNameHindi) ? "" : "error";
        errormsg += validateField(IsClosingBalanceForward) ? "" : "error";
        //errormsg += validateField(IsBudgetAffected) ? "" : "error";
        errormsg += validateField(GroupOrderNumber1) ? "" : "error";

        if (errormsg === "") {
            try {
                ConfirmationEditAlert();
            } catch (error) {
                console.error('Error in AJAX request:', error);
            }
        }
    });
    $(document).on("change", '#GroupHeadId', function () {
        var selectedValue = $('#GroupHeadId').val();

        CheckHeadLevel(selectedValue);
    });

});
function CheckHeadLevel(selectedValue) {
    $.ajax({
        url: "/MstGroupHead/GetGroupLevel",
        type: 'POST',
        data: { id: selectedValue },
        success: function (response) {
            debugger
            if (response === "OK") {
                $(".IsBudgetMain").css("display", "block");

            } else if (response === "NotOk") {
                $(".IsBudgetMain").css("display", "none");

            }
            else {
                swal.fire("Warning", response.Result, "warning");
            }
        },
        error: function (xhr, status, error) {
            swal.fire("Error", "An error occurred while processing your request.", "error");
        }
    });
}
function ConfirmationEditAlert() {

    showSwalConfirmation('Update')
        .then((result) => {
            if (result === true) {
                $("#frmEdit").submit();
            }
        })
        .catch((error) => {
            console.error("Error:", error);
        });
}
function ConfirmationAlert() {
    
    showSwalConfirmation('Save')
        .then((result) => {
            if (result === true) {
                $("#FormCreate").submit();
            }
        })
        .catch((error) => {
            console.error("Error:", error);
        });
}