var tData = [];
$(document).ready(function () {
	$("#dvDistrict").hide();
	$("#fieldDetails").hide();
	$("#OfficeTypeId").change(function () {
		if (this.value == 12) {
			$("#dvDistrict").show();
		}
		else {
			$("#dvDistrict").hide();
			BindOffices(this.value, 0);
		}
	});
	$("#DistrictId").change(function () {
		BindOffices($("#OfficeTypeId").val(), this.value);
	});

	$("#btnSearch").click(function () {
		var _errorMsg = "";
		_errorMsg += validateField(FinancialYear) ? "" : "error";
		_errorMsg += validateField(DemandMonth) ? "" : "error";
		_errorMsg += validateField(OfficeTypeId) ? "" : "error";
		_errorMsg += validateField(OfficeId) ? "" : "error";
		if ($("#OfficeTypeId").val() == 12) {
			_errorMsg += validateField(DistrictId) ? "" : "error";
		}
		if (_errorMsg === "") {
			var fdata = {
				FinancialYear: $("#FinancialYear").val(),
				DemandMonth: $("#DemandMonth").val(),
				OfficeTypeId: $("#OfficeTypeId").val(),
				OfficeId: $("#OfficeId").val(),
				DistrictId: $("#DistrictId").val()
			};
			$.ajax({
				url: "/TrnDemandRequestApproval/GetBudgetDemandlist",
				type: "GET",
				data: fdata,
				// dataType: 'json',
				success: function (result) {
					if (result !== null) {
						if (result === "NotFound") {
							Swal.fire("Warning", "No Record Found!", "warning");
						}
						else {
							$("#dvDetails").html(result);
							$("#fieldDetails").show();
							$("#FinancialYear").attr("disabled", "disabled");
							$("#DemandMonth").attr("disabled", "disabled");
							$("#OfficeTypeId").attr("disabled", "disabled");
							$("#OfficeId").attr("disabled", "disabled");
							$("#DistrictId").attr("disabled", "disabled");
						}
					}
				}
			});
		}
	});
	$("#btnApprove").click(function () {
		fnCallRemarkPopup(2);
	});
	$("#btnReject").click(function () {
		fnCallRemarkPopup(3);
	});
	$("#btnFinalSave").click(function () {
		var fdata = new FormData();
		var Msg = "";
		var _errorMsg = "";
		let _statusId = "";
		_errorMsg += validateField(txtRemark) ? "" : "error";
		if (_errorMsg === "") {
			_statusId = $("#hdnStatusId").val();
			if (_statusId != 0 || _statusId != "") {
				if (_statusId == 2)
					Msg = "Do you want to Approve Request.";
				else Msg = "Do you want to Reject Request.";
			}
			if (tData.length === 0 || _statusId === 0 || _statusId === "") {
				$('#RemarkModel').modal('hide');
				Swal.fire("Warning", "Please Select atleast one Ledger!", "warning");
				return;
			}
			else {
				fdata.append("StatusId", _statusId);
				fdata.append("mydata", JSON.stringify(tData));
				fdata.append("RequestRemark", $("#txtRemark").val());
				Swal.fire({
					title: "Are you sure?",
					text: Msg,
					type: "warning",
					confirmButtonColor: "#DD6B55",
					confirmButtonText: "Yes",
					allowOutsideClick: false,
					showCancelButton: true,
				}).then((result) => {
					if (result.isConfirmed) {
						$.ajax({
							url: "/TrnDemandRequestApproval/ApproveRejectBudgetDemand",
							type: "POST",
							contentType: "application/json",
							data: fdata,
							contentType: false,
							processData: false,
							success: function (response) {
								if (response != null) {
									if (response == "Ok") {
										tData.length = 0;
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
				});

			}
		}
	});
	//Select or Deselect table checkbox.
	$(document).on('change', '.chkAll', function () {
		var chkboxall = $(this).is(':checked');
		var rowCount = $("#tdDemand tr").length;
		for (var i = 1; i <= rowCount; i++) {
			$(`#tdDemand tr:nth-child(${i})`).find('input[type="checkbox"]').prop('checked', chkboxall);
		}
	});
	//Select or DeSelect Main Header by Row Check box.
	$(document).on('change', '.getRow', function () {
		if (this.checked == false) {
			$('#chkAll').prop('checked', false);
		}
		else {
			var rowCheckboxCount = $("#tdDemand .getRow");
			if (rowCheckboxCount.length === rowCheckboxCount.filter(':checked').length)
				$('#chkAll').prop('checked', true);
		}
	});
});
function fnBindtableRows() {
	var tbldata = [];
	var tblrow = $("#tdDemand tr").length;
	for (var i = 1; i <= tblrow; i++) {
		var cbk = $(`#tdDemand tr:nth-child(${i})`).find('input[type="checkbox"]');
		var IscheckedOrnot = cbk.prop('checked');
		if (IscheckedOrnot == true) {
			var vinputField = $(`#tdDemand tr:nth-child(${i})`).find('input[type="hidden"]');
			tbldata.push({ ["DemandRequestId"]: vinputField[0].value, ["DemandIsActive"]: IscheckedOrnot });
		}
	}
	return tbldata;
}
function fnCallRemarkPopup(id) {
	$("#hdnStatusId").val(0);
	$("#txtRemark").val();
	clearValidation('txtRemark');
	tData.length = 0;
	tData = fnBindtableRows();
	if (tData.length === 0) { Swal.fire("Warning", "Please Select atleast one Ledger!", "warning"); return; }
	else {
		$("#hdnStatusId").val(id);
		$('#RemarkModel').modal('show');
	}
}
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