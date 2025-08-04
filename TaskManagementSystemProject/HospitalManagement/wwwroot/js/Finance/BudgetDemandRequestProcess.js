//Budget Demand Request Start Here.
var tbldata = [];
$(document).ready(function () {
	$("#fieldDetails").hide();
	$("#btnSearch").click(function () {
		var _errorMsg = "";
		_errorMsg += validateField(txtDemandDate) ? "" : "error";
		var _date = $('#txtDemandDate').val();
		if (_errorMsg === "") {
			$.ajax({
				url: "/TrnDemandRequest/GetGroupLedgerlist",
				type: "GET",
				data: { DemandDate: JSON.stringify(_date) },
				datatype: 'json',
				success: function (result) {
					if (result != null) {
						if (result === "NotFound") {
							swal.fire("Warning", "No Record Found!", "warning");
						}
						else {
							$("#txtDemandDate").attr("disabled", true);
							$("#dvDetails").html(result);
							$("#fieldDetails").show();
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
		var fdata = new FormData();
		var _errorMsg = "";
		tbldata.length = 0;
		_errorMsg += validateField(txtDemandDate) ? "" : "error";
		_errorMsg += validateFileUpload(DemandOrderDoc) ? "" : "error";
		if (_errorMsg === "") {
			var rowCount = $("#tdDemand tr").length;
			for (var i = 1; i <= rowCount; i++) {
				var vinputField = $(`#tdDemand tr:nth-child(${i})`).find('input[type="hidden"]');
				let _ledgerId = vinputField.val();
				let _demandAmt = $(`#tdDemand tr:nth-child(${i})`).find('input[type="text"]');
				let Amt = _demandAmt.val();
				if (Amt != 0)
					tbldata.push({ ["LedgerId"]: _ledgerId, ["BudgetDemandAmount"]: Amt });
			}
			let Ddate = $("#txtDemandDate").val();
			var fileInput = $('#DemandOrderDoc')[0];
			var _file = fileInput.files[0];
			fdata.append("BudgetDemandate", Ddate);
			fdata.append("mydata", JSON.stringify(tbldata));
			fdata.append("DemandOrderDoc", _file);
			if (tbldata.length === 0) {
				Swal.fire("Warning", "Kindly Select Atleast One Legder", "warning");
				return;
			}
			showSwalConfirmation('Save')
				.then((result) => {
					if (result === true) {
						$.ajax({
							url: "/TrnDemandRequest/SaveDemandRequest",
							type: "POST",
							data: fdata,
							datatype: 'json',
							contentType: false,
							processData: false,
							success: function (result) {
								if (result != null) {
									if (result === "Ok") {
										showSwalAlertReloadPage("Demand Saved Successfully", "success");
									}
									else {
										swal.fire("Warning", result, "warning");
									}
								}
							},
							error: function (xhr, status, error) {
								console.error("Error loading data:", error);
							}
						});
					}
				});
		}
	});
	$('.uploadfile').change(function () {
		var myfile = null;
		var myfile = this.files;
		if (myfile[0] != undefined) {
			if (myfile[0].size >= 2 * 1024 * 1024) {
				alert("Document Size Should be less than 2MB");
				this.value = "";
				return;
			}
			if (!(myfile[0].type === "application/pdf")) {
				alert("Only Pdf format Accepted.");
				this.value = "";
				return;
			}
		}
	});
});
function showSwalAlertReloadPage(message, ic) {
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