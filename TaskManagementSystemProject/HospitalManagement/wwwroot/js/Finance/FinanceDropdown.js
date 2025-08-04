// for Reference -

//function GetTypeofSupply(ddlId, stateId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
//    const apiUrl = '/FinanceDropdown/GetTypeOfSupply';
//    const urlWithQuery = `${apiUrl}?stateId=${stateId}`;
//    FinancefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
//}

// Bind Type of Supply
function GetTypeofSupply(ddlId, SupplyTypeId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/FinanceDropdown/GetTypeOfSupply';
    FinancefnBindDropdown(ddlId, apiUrl, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

// Bind HSN by Type of supply
function GetHSNByTypeOfSupply(ddlId, SupplyTypeId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/FinanceDropdown/GetHSNBySupplyType';
    const urlWithQuery = `${apiUrl}?SupplyTypeId=${SupplyTypeId}`;
    FinancefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
// Bind Child Head Group

function GetAllChildHeadGroup(ddlId, Id, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/FinanceDropdown/BindAllChildHeadGroup';
    FinancefnBindDropdown(ddlId, apiUrl, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}
// Bind Ledger Maintain Type
function GetLedgerMaintainType(ddlId, Id, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/FinanceDropdown/BindLedgerMaintainType';
    FinancefnBindDropdown(ddlId, apiUrl, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

// Bind Type of Taxability
function GetTypeOfTaxability(ddlId, SupplyTypeId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/FinanceDropdown/GetTypeOfTaxability';
    FinancefnBindDropdown(ddlId, apiUrl, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}


// Bind Integrated Tax IGST(%)
function GetIntegratedTaxIGST(ddlId, SupplyTypeId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/FinanceDropdown/GetIntegratedTaxIGST';
    FinancefnBindDropdown(ddlId, apiUrl, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

// Bind Cost Center Sub Category by Cost Center Category ID
function BindCostCenterSubCategoryByCategoryId(ddlId, CostCenterId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/FinanceDropdown/GetSubCostCenterList';
    const urlWithQuery = `${apiUrl}?CostCenterId=${CostCenterId}`;
    FinancefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}


function BindBillByBillRefName(ddlId, LedgerId, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    const apiUrl = '/FinanceDropdown/GetBillByBillRefName';
    const urlWithQuery = `${apiUrl}?LedgerId=${LedgerId}`;
    FinancefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback);
}

 

function FinancefnBindDropdown(ddlId, urlWithQuery, selectedValue, defValue, defText, showDefVal, IsValStr, callback) {
    ddlId.innerHTML = '';
    const fragment = document.createDocumentFragment();
    if (showDefVal === '1') {
        const opt = document.createElement('option');
        opt.value = defValue;
        opt.textContent = defText;
        fragment.appendChild(opt);
    }
    $.ajax({
        type: "POST",
        url: urlWithQuery,
        success: function (response) {
            $.each(response, function (i, v) {
                const option = document.createElement('option');
                if (IsValStr === '1') {
                    option.value = v.StrId;
                    if (v.StrId === selectedValue) {
                        option.selected = true;
                    }
                }
                else {
                    option.value = v.Id;
                    if (v.Id === selectedValue) {
                        option.selected = true;
                    }
                }
                option.textContent = v.Name;

                fragment.appendChild(option);
            });
            ddlId.appendChild(fragment);
            // After data is populated, call the callback function
            if (typeof callback === 'function') {
                callback(); // Call the callback function
            }

        },
        failure: function () {
            alert("Error Failed");
        },
        error: function () {
            alert("Error:-" + Error);
        }
    });
}
//sadhana

function BindDivision(StateId, Type) {
    //var type = Type.value;
    let Divisionlist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/FinanceDropdown/BindDivision",
            data: { StateId: StateId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Divisionlist += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
                if (Type === 1) {
                    $("#DivisionId1").html(Divisionlist);
                }
                else {
                    $("#DivisionId").html(Divisionlist)
                }
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}

function BindDistrict(DivisionId, Type) {
    //var type = Type.value;
    let DistrictTypelist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/FinanceDropdown/BindDistrict",
            data: { DivisionId: DivisionId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    DistrictTypelist += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
                if (Type === 1) {
                    $("#DistrictId1").html(DistrictTypelist);
                }
                else {
                    $("#DistrictId").html(DistrictTypelist)
                }
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}

function BindBlock(DistrictId, Type) {
   // var type = Type.value;
    let Blocklist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/FinanceDropdown/BindBlock",
            data: { DistrictId: DistrictId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Blocklist += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
                if (Type === 1) {
                    $("#BlockId1").html(Blocklist);
                }
                else {
                    $("#BlockId").html(Blocklist)
                }
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindShankulByBlock(BlockId, Type ) {
    var SankulList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/FinanceDropdown/BindShankulByBlock",
        dataType: "json",
        data: { BlockId: BlockId },
        success: function (response) {

            if (response != null) {
                $.each(response, function (i, v) {
                    SankulList += "<option value='" + v.StrId + "'>" + v.Name + "</option>";
                });
            }
            if (Type === 1) {
                $("#SankulId1").html(SankulList);
            }
            else {
                $("#SankulId").html(SankulList)
            }
           
        },
        failure: function () {
            console.error("Failed to bind .");
        },
        error: function () {
            console.error("Error while binding .");
        }
    });



}
function BindOfficeType(OIStypeId,Type) {
    //var type = Type.value;
    let OfficeTypelist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/FinanceDropdown/BindOfficeType",
            data: { OIStypeId: OIStypeId },
            success: function (response) {
                $.each(response, function (i, v) {
                    OfficeTypelist += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
                if (Type === 1) {
                    $("#OfficeTypeId1").html(OfficeTypelist);
                }
                else {
                    $("#OfficeTypeId").html(OfficeTypelist)
                }
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
//function BindOfficeByTypeID(Id) {
//    debugger;
//   // var type = Type.value;
//    let Officelist = "<option value='0'>Select</option>";
//    $.ajax(
//        {
//            type: "POST",
//            url: "/FinanceDropdown/BindOfficeByTypeID",
//            data: { OfficeTypeId: Id },
//            success: function (response) {
//                ;
//                $.each(response, function (i, v) {
//                    Officelist += "<option value=" + v.StrId + ">" + v.Name + "</option>";
//                });
//                $("#OfficeId").html(Officelist);
//                //if (Type === 1) {
//                //    $("#OfficeId1").html(Officelist);
//                //}
//                //else {
//                //    $("#OfficeId").html(Officelist);
//                //}
                
//            },
//            failure: function () {
//                alert("Error Failed");
//            },
//            error: function () {
//                alert("Error:-" + Error);

//            }
//        });
//}
//function BindOfficeByTypeandBlockID(OfficeTypeId, BlockId, Type) {
//    debugger;
//    //var type = Type.value;
//    let Officelist = "<option value='0'>Select</option>";
//    $.ajax(
//        {
//            type: "POST",
//            url: "/FinanceDropdown/BindOfficeByTypeandBlockID",
//            data: { OfficeTypeId: OfficeTypeId, BlockId: BlockId },
//            success: function (response) {
//                ;
//                $.each(response, function (i, v) {
//                    Officelist += "<option value=" + v.Id + ">" + v.Name + "</option>";
//                });
//                if (Type === 1) {
//                    $("#InstituteId1").html(Officelist);
//                }
//                else {
//                    $("#InstituteId").html(Officelist);
//                }
                
//            },
//            failure: function () {
//                alert("Error Failed");
//            },
//            error: function () {
//                alert("Error:-" + Error);

//            }
//        });
//}

function BindOfficeByTypeandBlockID(OfficeTypeId, BlockId) {
    //var type = Type.value;
    let Officelist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/FinanceDropdown/BindOfficeByTypeandBlockID",
            data: { OfficeTypeId: OfficeTypeId, BlockId: BlockId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Officelist += "<option value=" + v.StrId + ">" + v.Name + "</option>";
                });
                $("#InstituteId").html(Officelist);
                //if (Type === 1) {
                //    $("#InstituteId1").html(Officelist);
                //}
                //else {
                //    $("#InstituteId").html(Officelist);
                //}
                
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindLedgerSchoolBySankulCode(ShankulCode) {
    var SchoolList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/FinanceDropdown/BindLedgerSchoolBySankulCode",
        dataType: "json",
        data: { ShankulCode: ShankulCode },
        success: function (response) {

            if (response != null) {
                $.each(response, function (i, v) {
                    SchoolList += "<option value='" + v.StrId + "'>" + v.Name + "</option>";
                });
            }
            $("#SchoolId").html(SchoolList);
        },
        failure: function () {
            console.error("Failed to bind .");
        },
        error: function () {
            console.error("Error while binding .");
        }
    });

}
function BindLedgerByOfficeID(OfficeCode) {
    let Ledgerlist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/FinanceDropdown/BindLedgerByOfficeID",
            data: { OfficeCode: OfficeCode },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Ledgerlist += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
                $("#LedgerId").html(Ledgerlist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindItemByOfficeID(OfficeCode) {
    let Itemlist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/FinanceDropdown/BindItemByOfficeID",
            data: { OfficeCode: OfficeCode },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Itemlist += "<option value=" + v.Id + ">" + v.Name + "</option>";
                });
                $("#ItemId").html(Itemlist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindOffices(ths,DistrictId) {
    //debugger;
    let officelist = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/FinanceDropdown/BindOfficelist",
        data: {
            OfficetypeId: ths,
            DistrictId: DistrictId
        },
        success: function (response) {
            //debugger;
            if (response != null) {

                $.each(response, function (i, v) {
                    officelist += "<option value=" + v.OfficeId + ">" + v.OfficeNameEng + '- (' + v.OfficeCode + ')' + "</option>";
                });
            }
            else {
                officelist = "<option value=''>No Record Found</option>";
            }
            $("#OfficeId").html(officelist);
        },
        failure: function () {

        },
        error: function () {

        }
    });

}
//sadhana

