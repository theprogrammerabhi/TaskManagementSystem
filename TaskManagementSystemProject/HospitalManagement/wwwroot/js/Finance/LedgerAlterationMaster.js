
function myCustomDelete(cellElement, cellInfo) {
    var dtOpeningAmt = document.getElementById("OpeningBalance").value;
    var EmpId = cellElement.row["data"]["TempId"];
    var CheckcrdrId = document.getElementById("CrDrStatus").value;
    var Checkcrdr = "Cr";
    if (CheckcrdrId === "true") {
        Checkcrdr = "Dr";
    }
    var RowId = cellElement.row["data"]["TempId"];
    $.ajax({
        type: "POST",
        url: "/MstLedger/DeleteRecord",
        data: {
            id: RowId,
            OpeningAmt: dtOpeningAmt,
            DFor: "Create"
        },
        success: function (response) {
            if (response.status == "OK") {
                document.getElementById("BillByBillTxAmt").value = response.RemainAmt;
                document.getElementById("BillCrDr").value = response.ReaminSide;
                RefreshGrid("gridContainer", response.CsResult);
                FillLeftAmount();
            }
            else {
                Swal.fire("Warning", "Try Again.", "warning");
            }
        },
        failure: function () {
            //alert();
        },
        error: function () {
            // alert();
        }
    });
}

function ManageGstApplicable() {

    var GSTApplicable = document.getElementById("IsGSTApplicable").value;  
  
    if (GSTApplicable === "false") {
        document.getElementById("TypeOfSupply").selectedIndex = 0;
        $('#TypeOfSupply').val('0').trigger('change');
        ClearHsnFieldsInledger();
        document.getElementById("divStateTax").style.display = "none";
        document.getElementById("divCentralTax").style.display = "none";
        document.getElementById("divIntegratedTax").style.display = "none";
        document.getElementById("divTaxiblityId").style.display = "none";
        document.getElementById("divHSNId").style.display = "none";
        document.getElementById("divTypeOfSupply").style.display = "none";
        document.getElementById("HSNVisibleStatus").value = "false";
        document.getElementById("divGSTApplicabledate").style.display = "none";
        document.getElementById("divreversecharge").style.display = "none";
        document.getElementById("IsReverseCharge").value = "false";
        document.getElementById("GSTApplicabledate").value = '';
    } else {
        document.getElementById("divStateTax").style.display = "block";
        document.getElementById("divCentralTax").style.display = "block";
        document.getElementById("divIntegratedTax").style.display = "block";
        document.getElementById("divTaxiblityId").style.display = "block";
        document.getElementById("divHSNId").style.display = "block";
        document.getElementById("divTypeOfSupply").style.display = "block";
        document.getElementById("HSNVisibleStatus").value = "true";
        document.getElementById("divGSTApplicabledate").style.display = "block";
        document.getElementById("divreversecharge").style.display = "block";
    }
}
function BindHSNByTypeOfSupply(ths) {
    ClearHsnFieldsInledger();
    
    var SupplyType = document.getElementById("TypeOfSupply").value;
    GetHSNByTypeOfSupply(HSNId, SupplyType, '0', '0', 'Select', '1', '0');
}

function EnableOnTrueStatus() {
    document.getElementById("RegistrationType").disabled = false;
    document.getElementById("AccountTypeId").disabled = false;
    document.getElementById("IFSCCode").removeAttribute("readonly");
    document.getElementById("AccountNumber").removeAttribute("readonly");
    document.getElementById("MalingName").removeAttribute("readonly");
    document.getElementById("StateId").disabled = false;

    document.getElementById("MalingAddress").removeAttribute("readonly");
    document.getElementById("MobileNumber").removeAttribute("readonly");
    document.getElementById("EmailAddress").removeAttribute("readonly");
    document.getElementById("City").removeAttribute("readonly");
    document.getElementById("PinCode").removeAttribute("readonly");
    document.getElementById("PANNumber").removeAttribute("readonly");
    document.getElementById("GSTNumber").removeAttribute("readonly");
    document.getElementById("IFSCCode").setAttribute("required", "");
    document.getElementById("AccountNumber").setAttribute("required", "");
    //document.getElementById("GSTNumber").setAttribute("required", "");
    document.getElementById("IsGSTApplicable").disabled = true;
}
function DisableOnFalseStatus() {
    clearValidation("RegistrationType");
    clearValidation("AccountTypeId");
    clearValidation("IFSCCode");
    clearValidation("AccountNumber");
    clearValidation("MalingName");
    clearValidation("StateId");
    clearValidation("MalingAddress");
    clearValidation("MobileNumber");
    clearValidation("EmailAddress");
    clearValidation("City");
    clearValidation("PinCode");
    clearValidation("PANNumber");
    clearValidation("GSTNumber");
    clearValidation("GSTApplicabledate");

    const ddlAccountTypeId = $("#AccountTypeId");
    ddlAccountTypeId.val('').trigger('change');
    document.getElementById("RegistrationType").disabled = true;
    document.getElementById("AccountTypeId").disabled = true;
    document.getElementById("IFSCCode").removeAttribute("required");
    document.getElementById("AccountNumber").removeAttribute("required");
    document.getElementById("IFSCCode").setAttribute("readonly", "");
    document.getElementById("AccountNumber").setAttribute("readonly", "");
    document.getElementById("MalingName").setAttribute("readonly", "");
    document.getElementById("StateId").disabled = true;
    document.getElementById("MalingAddress").setAttribute("readonly", "");
    document.getElementById("MobileNumber").setAttribute("readonly", "");
    document.getElementById("EmailAddress").setAttribute("readonly", "");
    document.getElementById("City").setAttribute("readonly", "");
    document.getElementById("PinCode").setAttribute("readonly", "");
    document.getElementById("PANNumber").setAttribute("readonly", "");
    document.getElementById("GSTNumber").setAttribute("readonly", "");
    document.getElementById("GSTNumber").removeAttribute("required");
    document.getElementById("GSTApplicabledate").removeAttribute("required");
    document.getElementById("IsGSTApplicable").disabled = false;
    // document.getElementById("AccountTypeId").removeAttribute("required");
    // document.getElementById("AccountTypeId").setAttribute("readonly", "");
    // document.getElementById("StateId").removeAttribute("required");
    // document.getElementById("StateId").setAttribute("readonly", "");

}
function ClearFields() {
    
    document.getElementById("BillByBillName").value = null;
    document.getElementById("BillByBillConsigneeName").value = null;
    document.getElementById("SchemeId").value = 0;
    document.getElementById("BillByBillOrderNo").value = null;
    document.getElementById("BillByBillOrderDate").value = null;



}