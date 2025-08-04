
$(document).ready(function () {
    
    BackToLEdger();
    $("#btnSubmit").click(async function (event) {
    
        event.preventDefault();
        var VisibleStatu = document.getElementById("VisibleStatus").value;
        var HSNVisibleStatu = document.getElementById("HSNVisibleStatus").value;
        var varOpeningBalance = document.getElementById("OpeningBalance").value;
        var isGSTApplicable = document.getElementById("IsGSTApplicable").value;
        var RegType = document.getElementById("RegistrationType").value;
        document.getElementById("StateId").disabled = false;
        var errormsg = "";

        if (VisibleStatu === "true") {
            errormsg += validateField(RegistrationType) ? "" : "Select Registration Type /n";
            if (RegType === "Composition" || RegType === "Regular") {
                errormsg += validateField(PANNumber) ? "" : "Enter PAN Number /n";
                errormsg += validateField(GSTNumber) ? "" : "Enter GST Number /n";
            }
            //errormsg += validateField(IFSCCode) ? "" : "Enter IFSC Code /n";
            //errormsg += validateField(AccountTypeId) ? "" : "Select Account Type /n";
            //errormsg += validateField(AccountNumber) ? "" : "Enter Account Number /n";
            //errormsg += validateField(MalingName) ? "" : "Enter Maling Name /n";
            errormsg += validateField(StateId) ? "" : "Select State /n";
            //errormsg += validateField(MalingAddress) ? "" : "Enter Maling Address /n";
            //errormsg += validateField(MobileNumber) ? "" : "Enter Mobile Number /n";
            //errormsg += validateField(EmailAddress) ? "" : "Enter Email Address /n";
            //errormsg += validateField(City) ? "" : "Enter City Name /n";
            //errormsg += validateField(PinCode) ? "" : "Enter PinCode Name /n";
            
        }
        else {
            DisableOnFalseStatus();
        }
       
        if (HSNVisibleStatu == "true") {
            errormsg += validateField(HSNId) ? "" : "Select HSN/SAC Code /n";
        }
        else {
            clearValidation("HSNId");
        }
        errormsg += validateField(LedgerNameEng) ? "" : "Enter Ledger Name /n";
        errormsg += validateField(LedgerNameHindi) ? "" : "Enter Ledger In Hindi Name /n";
        errormsg += validateField(LedgerCode) ? "" : "Enter Ledger Code /n";
        errormsg += validateField(GroupHeadId) ? "" : "Select Ledger Group Head /n";
        //errormsg += validateField(LedgerAlias) ? "" : "Enter Ledger Alias /n";
        if (isGSTApplicable == "true") {
            errormsg += validateField(GSTApplicabledate) ? "" : "Enter GST Applicable date /n";
        }

        if (varOpeningBalance === "0" || varOpeningBalance === "0.00") {
            clearValidation("OpeningBalance");
        } else {
            errormsg += validateField(OpeningBalance) ? "" : "Enter Opening Balance /n";
        }

        if (parseFloat(document.getElementById("OpeningBalance").value) > 0 && document.getElementById("LedgerMaintainTypeId").value === "2") {

            document.getElementById("BillLedgerName").value = document.getElementById("LedgerNameEng").value
            var CheckcrdrId = document.getElementById("CrDrStatus").value;

            var Checkcrdr = "Cr";
            if (CheckcrdrId === "true") {
                Checkcrdr = "Dr";
                document.getElementById("CrTotal").value = 0//(document.getElementById("OpeningBalance").value) * 2;
                document.getElementById("DrTotal").value = (-1 * (document.getElementById("OpeningBalance").value));
            }
            else {
                document.getElementById("DrTotal").value = 0//(document.getElementById("OpeningBalance").value) * 2;
                document.getElementById("CrTotal").value = (document.getElementById("OpeningBalance").value);
            }
            document.getElementById("BillOpeningBalance").value = document.getElementById("OpeningBalance").value + " " + Checkcrdr
            document.getElementById("BillByBillTxAmt").value = document.getElementById("OpeningBalance").value
            document.getElementById("BillCrDr").value = Checkcrdr;

            errormsg += ("BillByBill")

            var lLedgerCode = document.getElementById("LedgerCode").value;

            $.ajax({
                type: "GET",
                url: "/MstLedger/GetBilllistCreate",
                data: { dtLedgerCode: lLedgerCode },
                success: function (response) {
                    if (response != null) {

                        if (response.StatusCode === 'Ok') {
                            document.getElementById("DivBillByBillModel").style.display = "block";
                            document.getElementById("DivledgerModel").style.display = "none";
                            RefreshGrid("gridContainer", response.Result);
                            document.getElementById("StateId").disabled = true;
                        }
                        else if (response.StatusCode === 'Exists') {
                            swal.fire("Warning", response.Result, "warning");
                        }
                        else {
                            document.getElementById("DivBillByBillModel").style.display = "block";
                            document.getElementById("DivledgerModel").style.display = "none";
                            RefreshGrid("gridContainer", []);
                        }
                    }
                    else {
                        RefreshGrid("gridContainer", []);
                    }
                },
                failure: function () {
                    Swal.fire("Warning", AlertMessageEnum.noRecordFound, "warning");
                },
                error: function () {
                    Swal.fire("Warning", AlertMessageEnum.noRecordFound, "warning");
                }
            });
        }
        if (errormsg === "") {
            try {
                ConfirmationAlert();

            } catch (error) {

            }
        }


    });
    $("#btnAdd").click(async function (event) {
        event.preventDefault();
        var errormsg = "";
        errormsg += validateField(BillByBillTxAmt) ? "" : "Enter BillByBill TxAmt /n";
        if (errormsg === "") {
            var BillTxAmt = document.getElementById("BillByBillTxAmt").value;
            var BillOpeningAmt = document.getElementById("BillOpeningBalance").value;

            if (BillTxAmt > 0) {
                AddBill();
            }
            else {
                Swal.fire("Warning", "Bill By Bill Transaction Amount Should Be Greater Tham Zero", "warning");
            }
        }
    });
    $("#btnFinalSubmit").click(async function (event) {
        event.preventDefault();
        ConfirmationAlert();
    });   
   
    

});
function ManageGstApplicable() {

   
    var GSTApplicable = document.getElementById("IsGSTApplicable").value;
    document.getElementById("TypeOfSupply").selectedIndex = 0;
    $('#TypeOfSupply').val('0').trigger('change');
    ClearHsnFieldsInledger();
    if (GSTApplicable === "false") {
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

function BackToLEdger() {
    
    document.getElementById("DivBillByBillModel").style.display = "none";
    document.getElementById("DivledgerModel").style.display = "block";
}


function BindHSNByTypeOfSupply(ths) {
    ClearHsnFieldsInledger();
    var SupplyType = document.getElementById("TypeOfSupply").value;
    GetHSNByTypeOfSupply(HSNId, SupplyType, '0', '0', 'Select', '1', '0');
}
function copyledgername() {
    document.getElementById("AccountHolderName").value = document.getElementById("LedgerNameEng").value
}
$("#IFSCCode").focusout(function () {
    if ($(this).val() != "" && $(this).val() != undefined) {
        var _IFSCVal = $(this).val();
        var _IFSCId = $(this);
        
        if (_IFSCVal.length === 11) {
            $.ajax({
                url: "/EmployeeRegistration/GetBankDetailsbyIFSCCode",
                type: 'POST',
                data: { IfscCode: $(this).val() },
                success: function (response) {
                    if (response === null || response.length === 0) {
                        swal.fire("Warning", "Bank details is not available for the entered </br> IFSC Code: " + _IFSCVal + ". ", "warning");
                        _IFSCId.val("");
                        $("#BankName").val("");
                        $("#BranchName").val("");
                    }
                    else {
                        $.each(response, function (i, v) {
                            $("#BankName").val(v.BankName);
                            $("#BranchName").val(v.BranchName);
                            $("#IFSCCodeId").val(v.IFCSCodeId);
                            clearValidation("BankName");
                            clearValidation("BranchName");
                        });
                    }

                },
                error: function (response) {
                    // alert("Unknown Bank and Branch Details");
                    swal.fire("Warning", "IFSC Code: " + _IFSCVal + " is invalid.", "warning");
                    _IFSCId.val("");
                    clearValidation("BankName");
                    clearValidation("BranchName");
                    $("#BankName").val("");
                    $("#BranchName").val("");
                }
            });
        }
        
    }
    else {
        clearValidation("BankName");
        clearValidation("BranchName");
        $("#BankName").val("");
        $("#BranchName").val("");
        return;
    }
})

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
function BindHSNData() {
    let HSNId = document.getElementById("HSNId").value;
    ClearHsnFieldsInledger();
    $.ajax({
        type: "GET",
        url: "/MstHSN/GetHSNMasterData",
        data: { HSNId: HSNId },
        success: function (response) {
            if (response != null) {
                if (response.StatusCode === 'Ok') {
                    document.getElementById("TaxiblityId").value = response.Result[0].Taxiblity;
                    document.getElementById("IntegratedTax").value = response.Result[0].IntegratedTax;
                    document.getElementById("CentralTax").value = response.Result[0].CGSTPer;
                    document.getElementById("StateTax").value = response.Result[0].SGSTPer;
                } else Swal.fire("Warning", AlertMessageEnum.noRecordFound, "warning");

            } else Swal.fire("Warning", AlertMessageEnum.noRecordFound, "warning");

        },
        failure: function () {
            Swal.fire("Warning", AlertMessageEnum.noRecordFound, "warning");
        },
        error: function () {
            Swal.fire("Warning", AlertMessageEnum.noRecordFound, "warning");
        }
    });
}


function AddBill() {
    var errormsg = "";
    errormsg += validateField(BillByBillTxDate) ? "" : "Select BillByBill Date /n";
    errormsg += validateField(BillByBillRefTypeId) ? "" : "Select BillByBillRef Type /n";
    errormsg += validateField(BillByBillName) ? "" : "Enter BillByBill Name /n";
    errormsg += validateField(BillByBillTxAmt) ? "" : "Enter BillByBill TxAmt /n";
    if (errormsg === "") {
        var BillTxDate = document.getElementById("BillByBillTxDate").value;
        var RefTypeId = document.getElementById("BillByBillRefTypeId").value;
        var BillName = document.getElementById("BillByBillName").value;
        var BillTxAmt = parseFloat(document.getElementById("BillByBillTxAmt").value);
        var BillConsigneeName = document.getElementById("BillByBillConsigneeName").value;
        var BillSchemeId = document.getElementById("SchemeId").value;
        var BillOrderNo = document.getElementById("BillByBillOrderNo").value;
        var BillOrderDate = document.getElementById("BillByBillOrderDate").value;
        var BillCrDrp = document.getElementById("BillCrDr").value;
        var LedgerIdDrp = 0;
        var ledgerCodeDrp = document.getElementById("LedgerCode").value;
        var LedgerOpening = document.getElementById("OpeningBalance").value;;
        if (document.getElementById("CrDrStatus").value == "true") {
            LedgerOpening = (-1 * document.getElementById("OpeningBalance").value);
        }
        var datalist = [{
            dtBillTxDate: BillTxDate,
            dtRefTypeId: RefTypeId,
            dtBillName: BillName,
            dtBillTxAmt: BillTxAmt,
            dtBillConsigneeName: BillConsigneeName,
            dtBillSchemeId: BillSchemeId,
            dtBillOrderNo: BillOrderNo,
            dtBillOrderDate: BillOrderDate,
            dtBillCrDr: BillCrDrp,
            dtLedgerId: LedgerIdDrp,
            dtledgerCode: ledgerCodeDrp,
            dtOpening: LedgerOpening,

        }];
        event.preventDefault();
        $.ajax({
            url: "/MstLedger/AddBillByBilllistCreate",
            datatype: 'json',
            type: 'post',
            data: { datalist: JSON.stringify([datalist]) },
            cache: false,
            success: function (result) {

                if (result != null) {
                    if (result.Status == "OK") {
                        document.getElementById("BillByBillTxAmt").value = result.RemainAmt;
                        document.getElementById("BillCrDr").value = result.ReaminSide;
                        RefreshGrid("gridContainer", result.CsResult);
                        FillLeftAmount();
                        ClearFields();
                    }
                    else if (result.Status == "Exists") {
                        Swal.fire("Warning", "This Refrence Name Already Exists", "warning");
                    }
                    else { Swal.fire("Warning", result.Status, "warning"); }
                }
            },
        });
    }
}
function RefreshGrid(GridId, GridData) {
    let element = document.getElementById(GridId);
    let instance = DevExpress.ui.dxDataGrid.getInstance(element);
    instance.beginUpdate();
    instance.option("dataSource", GridData);
    instance.endUpdate();
}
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
//fill the amount which is left to equal dr and cr
function FillLeftAmount() {

    document.getElementById("divbtnSave").style.display = "none";
    if (document.getElementById("BillByBillTxAmt").value === "0" || document.getElementById("BillByBillTxAmt").value === "0.00") {
        document.getElementById("divbtnSave").style.display = "block";
    }

}
function ConfirmationAlert() {
   
    showSwalConfirmation('Save')
        .then((result) => {
            if (result === true) {
               
                document.getElementById("BillByBillName").removeAttribute("required");
                document.getElementById("BillByBillTxAmt").removeAttribute("required");

                var accounttypename = '';
                var accounttypeid = document.getElementById("AccountTypeId").value;
                if (accounttypeid === "0" || accounttypeid === null || accounttypeid === "") {
                    accounttypename = ''
                    //document.getElementById("AccountTypeId").val(0);
                }
                else {
                    var dropdown = document.getElementById("AccountTypeId");
                    accounttypename = dropdown.options[dropdown.selectedIndex].text;
                }
                //document.getElementById("AccountTypeName").innerHTML(accounttypename);
                $('#AccountTypeName').val(accounttypename);
                $("#CreateLedger").submit();

            }
        })
        .catch((error) => {
            console.error("Error:", error);
            swal.fire("Sorry", "Please try after sometime.", "error");
        });
}
function ClearFields() {

    document.getElementById("BillByBillName").value = null;
    document.getElementById("BillByBillConsigneeName").value = null;
    document.getElementById("SchemeId").value = 0;
    document.getElementById("BillByBillOrderNo").value = null;
    document.getElementById("BillByBillOrderDate").value = null;
   
    

}
function BindState() {
   
    document.getElementById("StateId").disabled = false;
    let GstNo = document.getElementById("GSTNumber").value;
    let pan = extractPANFromGST(GstNo);
    if (GstNo != "" && GstNo.length >= 2) {
        $.ajax({
            type: "GET",
            url: "/MstLedger/GetStateName",
            data: { GSTNumber: GstNo },
            success: function (response) {
                if (response != null) {
                   
                    if (response.StatusCode === 'Ok') {
                      
                        // document.getElementById("StateId").value = response.Result[0].StateId;
                        // document.getElementById("StateId").textContent = response.Result[0].StateNameEng;
                        let state = response.Result[0];
                        var dropdown = $('#StateId');
                        // let option = document.createElement("option");
                        // option.value = state.StateId;
                        // option.textContent = state.StateNameEng; // Display the state name in English
                        // dropdown.appendChild(option);
                        setSelectedValue(dropdown, state.StateId);
                        document.getElementById("StateId").disabled = true;
                        document.getElementById("PANNumber").value = pan;
                        document.getElementById("PANNumber").setAttribute("readonly", "");
                    } else {
                        swal.fire("Warning", response.Result, "warning");
                    }

                } else Swal.fire("Warning", AlertMessageEnum.noRecordFound, "warning");

            },
            failure: function () {
                Swal.fire("Warning", AlertMessageEnum.noRecordFound, "warning");
            },
            error: function () {
                Swal.fire("Warning", AlertMessageEnum.noRecordFound, "warning");
            }

        });
    }
}
function setSelectedValue(dropdown, selectedValue) {
    // Select the option by value
    dropdown.val(selectedValue); // Select the option by value

    // For Select2 dropdowns, trigger 'change' event to ensure it refreshes
    dropdown.trigger('change');
}
function extractPANFromGST(gstin) {
    // GSTIN should be exactly 15 characters
    if (gstin.length === 15) {
        // Extract PAN (characters from 3rd to 12th)
        let pan = gstin.substring(2, 12);
        return pan;
    } else {
        // Invalid GSTIN length
        return "Invalid GSTIN";
    }
}
