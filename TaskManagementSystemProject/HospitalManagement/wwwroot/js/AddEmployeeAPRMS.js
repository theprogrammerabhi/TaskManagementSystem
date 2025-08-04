var k = 0;
var kk = 0;
var id, UniqueId;
function dataGrid_rowIndex_cellTemplate(element, info) {
    var pageIndex = info.component.pageIndex();
    var pageSize = info.component.pageSize();
    var rowIndex = info.rowIndex + 1 + (pageIndex * pageSize);
    element.html(rowIndex);
}
function displayControls(name, condition, validcondition) {
    var ctrl = $('#' + name).find('.form-select1');
    ctrl.val('').trigger('change');
    if (condition == 'yes') {
        $('#' + name).removeAttr('style');
        $('#' + name).attr('style', 'display:block');

        if (validcondition == 'yes') {
            ctrl.removeAttr('data-val');
            ctrl.attr('data-val', 'true');
        }
        else {
            ctrl.removeAttr('data-val');
        }
    }
    else {
        $('#' + name).removeAttr('style');
        $('#' + name).attr('style', 'display:none');
        if (validcondition == 'yes') {
            ctrl.removeAttr('data-val');
            ctrl.attr('data-val', 'true');
        }
        else {
            ctrl.removeAttr('data-val');
        }
    }

}
$(document).ready(function () {
    var pager = $('#gridContainer .dx-pager');
    pager.detach().prependTo('#gridContainer');
    $("#PurchaseDate").attr('max', new Date().toISOString().split("T")[0]);
});
function getOwnerName(ths) {
    var nameType = ths.search('Self');
    if (nameType >= 0) {
        $('#OwnerName').val($('#EmployeeName').val());
        $('#OwnerName').removeAttr('readonly');
        $('#OwnerName').attr('readonly', 'readonly');
    }
    else {
        $('#OwnerName').val('');
        $('#OwnerName').removeAttr('readonly');
    }
}
function BindDivisionsNotOtherState(ths) {
    $("#DistrictId").html('');
    $("#BlockId").html('');
    var controlValue = $('#StateId option:selected').text();
    var valid = controlValue.search('Madhya Pradesh');
    if (valid >= 0) {
        displayControls('dvDivision', 'yes', 'yes');
        displayControls('dvDistrict', 'yes', 'yes');
        displayControls('dvBlock', 'yes', 'yes');
        displayControls('dvGrampanchayat', 'yes', 'no');
        displayControls('dvVillage', 'yes', 'no');
        displayControls('dvstateAddress', 'no', 'no');
        $('#AddressType').val(1);
        var divisonsList = "<option value=''>Select</option>";
        $.ajax({
            type: "POST",
            url: "/DropDowns/BindDivision",
            dataType: "json",
            data: { stateId: ths },
            success: function (response) {
                if (response != null) {
                    $.each(response, function (i, v) {
                        if (v.IsActive == true) {
                            divisonsList += "<option value=" + v.DivisionId + ">" + v.DivisionNameEng + '- (' + v.DivisionCode + ')' + "</option>";
                        }

                    });
                }
                $("#DivisionId").html(divisonsList);
                $("#DistrictId").html("<option value=''>Select</option>");
                $("#BlockId").html("<option value=''>Select</option>");
                $("#VillageId").html("<option value=''>Select</option>");
                $("#GramPanchayatId").html("<option value=''>Select</option>");
            },
            failure: function () {
                swal.fire({ title: "Warning", text: "No data found..", type: "warning", icon: "warning", iconColor: '#FF0000' });
            },
            error: function () {
                
            }
        }).then(function () {
            clearValidationApplicable();
        });
    }
    else {
        displayControls('dvDivision', 'no', 'no');
        displayControls('dvDistrict', 'no', 'no');
        displayControls('dvBlock', 'no', 'no');
        displayControls('dvGrampanchayat', 'no', 'no');
        displayControls('dvVillage', 'no', 'no');
        displayControls('dvstateAddress', 'yes', 'yes');
        $('#AddressType').val(0);
    }

}
$('.numbers').on('focusout', function () {
    if (!isNaN(this.value) && this.value != '' && this.value != undefined)
        this.value = parseFloat(this.value).toFixed(2);
});
function AreaCalculation(ths) {
    if (ths != null && ths != undefined && ths != '' && ths != "Select") {
        var areaType = ths.search('Agricultural Land');
        if (areaType >= 0) {
            $('#dvhctr').show();
            $('#dvsqft').hide();
            $('#PropertyAreaSqft').val('');
            $('#PropertyAreaSqft').removeAttr('data-val');
            $('#PropertyAreahctr').removeAttr('data-val');
            $('#PropertyAreahctr').attr('data-val', 'true');
        }
        else {
            $('#dvsqft').show();
            $('#dvhctr').hide();
            $('#PropertyAreahctr').val('');
            $('#PropertyAreahctr').removeAttr('data-val');
            $('#PropertyAreaSqft').removeAttr('data-val');
            $('#PropertyAreaSqft').attr('data-val', 'true');
        }
    }
    else {
        $('#dvhctr').hide();
        $('#dvsqft').hide();
    }
}
function myCustomView(cellElement, cellInfo) {
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to Update Record ?",
        type: 'warning',
        icon: "warning",
        iconColor: '#FF0000',
        showCancelButton: true,
        confirmButtonColor: '#3085D6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes'
    }).then((result) => {
        if (result.value) {
            Swal.fire({
                type: 'success',
                title: 'Loading Please Wait!',
                icon: "success",
                text: 'Loading Please Wait!',
                timer: 500,
                showConfirmButton: false,
                allowOutsideClick: false,
                allowEscapeKey: false
            }).then(function () {
                id = cellElement.row["data"]["APRMSId"];
                UniqueId = cellElement.row["data"]["AprmsUniqueId"];
                $('#AcademicYear').val(cellElement.row["data"]["AcademicYear"]).trigger("change");
                $('#EmployeeName').val(cellElement.row["data"]["EmployeeName"]);
                $('#DesignationName').val(cellElement.row["data"]["DesignationName"]);
                $('#Salary').val(cellElement.row["data"]["Salary"]);
                $('#StateId').val(cellElement.row["data"]["StateId"]).trigger('change');
                setTimeout(function () {
                    $('#DivisionId').val(cellElement.row["data"]["DivisionId"]).trigger('change');
                }, 1000);
                setTimeout(function () {
                    $("#DistrictId").val(cellElement.row["data"]["DistrictId"]).trigger("change");
                }, 2000);
                setTimeout(function () {
                    $('#BlockId').val(cellElement.row["data"]["BlockId"]).trigger("change");
                }, 4000);
                setTimeout(function () {
                    $('#GramPanchayatId').val(cellElement.row["data"]["GramPanchayatId"]).trigger("change");
                }, 6000);
                setTimeout(function () {
                    $('#VillageId').val(cellElement.row["data"]["VillageId"]).trigger("change");
                }, 8000);
                $('#PropertyId').val(cellElement.row["data"]["PropertyId"]).trigger("change");
                $('#PropertyAreaSqft').val(cellElement.row["data"]["PropertyAreaSqft"]);
                $('#PropertyAreahctr').val(cellElement.row["data"]["PropertyAreahctr"]);
                $('#PropertyValue').val(cellElement.row["data"]["PropertyValue"]);
                $('#PropertyOwnerId').val(cellElement.row["data"]["PropertyOwnerId"]).trigger("change");
                $('#OwnerName').val(cellElement.row["data"]["OwnerName"]);
                $('#SellerName').val(cellElement.row["data"]["SellerName"]);
                $('#PropertySourceId').val(cellElement.row["data"]["PropertySourceId"]).trigger("change");
                var purdate = new Date(cellElement.row["data"]["PurchaseDate"]);
                if ((purdate.getMonth()+1).toString().length == 1) {
                    var curMonth = '0' + (purdate.getMonth() + 1)
                }
                else {
                    var curMonth = (purdate.getMonth() + 1)
                }
                if (purdate.getDate().toString().length == 1) {
                    var curDate = '0' + (purdate.getDate())
                }
                else {
                    var curDate = + (purdate.getDate())
                }
                var purdate = (purdate.getFullYear() + '-' + curMonth + '-' + curDate).toString();
                $('#PurchaseDate').val(purdate);

                var incrDate = new Date(cellElement.row["data"]["IncrementDate"]);
                if ((incrDate.getMonth()+1).toString().length == 1) {
                    var curMonth = '0' + (incrDate.getMonth() + 1)
                }
                else {
                    var curMonth = (incrDate.getMonth() + 1)
                }
                if (incrDate.getDate().toString().length == 1) {
                    var curDate = '0' + (incrDate.getDate())
                }
                else {
                    var curDate = + (incrDate.getDate())
                }
                var incrdate = (incrDate.getFullYear() + '-' + curMonth + '-' + curDate).toString();
                $('#IncrementDate').val(incrdate);
                $('#MobileNumber').val(cellElement.row["data"]["MobileNumber"]);
                $('#SellerAddress').val(cellElement.row["data"]["SellerAddress"]);
                $('#AnnualIncomeofProperty').val(cellElement.row["data"]["AnnualIncomeofProperty"]);
                $('#Accusation').val(cellElement.row["data"]["Accusation"]);
                $('#StateAddress').val(cellElement.row["data"]["StateAddress"])
                $('#btnAdd').val('Update');
            });
        }
    });


}
function DeleteData(cellElement, cellInfo) {
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to delete this record?",
        type: 'warning',
        icon: "warning",
        iconColor: '#FF0000',
        showCancelButton: true,
        confirmButtonColor: '#3085D6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes'
    }).then((result) => {
        if (result.value) {
            var aprmsid = cellElement.row["data"]["APRMSId"];
            var aprmsUniqueId = cellElement.row["data"]["AprmsUniqueId"];
            $.ajax({
                url: "/AddEmployeeAPRMS/DeleteEmployeeAPRMSData",
                type: 'POST',
                data: { aprmsid: aprmsid, aprmsUniqueId: aprmsUniqueId },
                success: function (response) {
                    if (response.response == "true") {
                        var propCheckpurchased = $('input[name="IsPropertyPurchased"]:checked').val();
                        if (propCheckpurchased == 'true') {
                            document.getElementById("pnlData").style.display = "block";
                            let element = document.getElementById("gridContainer");
                            let instance = DevExpress.ui.dxDataGrid.getInstance(element);
                            instance.refresh();
                            $("#divAPRMSList").show();
                            swal.fire({
                                type: 'success',
                                title: 'Success!',
                                icon: "success",
                                text: 'Record Deleted Successfully!'
                            });
                        }
                        else {
                            document.getElementById("pnlData").style.display = "none";
                        }
                    }
                    else {
                        swal.fire({ title: "Warning", text: response.message, type: "warning", icon: "warning", iconColor: '#FF0000' }).then(function () {
                            clearControlcustom();
                        });
                    }
                },
            });
        }
    });
}
var id = '';
function BindDistrictByDivisionId(ths) {
    $("#DistrictId").empty();
    let districtList = "<option value=''>-- Select --</option>";
    $.ajax({
        type: "POST",
        url: "/DivisionMaster/BindDistrict",
        data: { divisionId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    districtList += "<option value=" + v.DistrictId + ">" + v.DistrictNameEng + '- (' + v.DistrictId + ')' + "</option>";
                });
            }
            $("#DistrictId").html(districtList);
            $("#BlockId").html("<option value=''>Select</option>");
            $("#VillageId").html("<option value=''>Select</option>");
            $("#GramPanchayatId").html("<option value=''>Select</option>");
        },
        failure: function () {
            swal.fire({ title: "Warning", text: "No data found..", type: "warning", icon: "warning", iconColor: '#FF0000' });
        },
        error: function () {
            
        }
    });
}
function BindBlockByDistrictId(ths) {
    $("#BlockId").empty();
    let blockList = "<option value=''>-- Select --</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/BindBlock",
        data: { districtId: ths },
        success: function (response) {
            if (response != null) {
                $.each(response, function (i, v) {
                    blockList += "<option value=" + v.BlockId + ">" + v.BlockNameEng + '- (' + v.BlockId + ')' + "</option>";
                });
            }
            $("#BlockId").html(blockList);
            $("#VillageId").html("<option value=''>Select</option>");
            $("#GramPanchayatId").html("<option value=''>Select</option>");
        },
        failure: function () {
            swal.fire({ title: "Warning", text: "No data found..", type: "warning", icon: "warning", iconColor: '#FF0000' });
        },
        error: function () {
            
        }
    });
}
$("#btnClear").on("click", function () {
    $.ajax({
        url: "/AddEmployeeAPRMS/ClearEmployeeAPRMSData",
        type: 'POST',
        success: function (response) {
            if (response.response == "true") {
                var propCheckpurchased = $('input[name="IsPropertyPurchased"]:checked').val();
                if (propCheckpurchased == 'true') {
                    document.getElementById("pnlData").style.display = "block";
                    let element = document.getElementById("gridContainer");
                    let instance = DevExpress.ui.dxDataGrid.getInstance(element);
                    instance.refresh();
                    $("#divAPRMSList").show();
                    clearControlcustom();
                    clearValidations();
                }
                else {
                    document.getElementById("pnlData").style.display = "none";
                }
            }
            else {
                swal.fire({ title: "Warning", text: response.message, type: "warning", icon: "warning", iconColor: '#FF0000' }).then(function () {
                    clearControlcustom();
                    clearValidations();
                });
            }
        },
    });
})
function FormatCellonCondition(cellInfo) {
    if (cellInfo.rowType == "data" && cellInfo.column.dataField === 'PropertyAreahctr' ) {
        if (cellInfo.rowType == "data" && cellInfo.data.PropertyAreahctr == null) {
            var cell = cellInfo.cellElement;
            cell.html("NA");
        }       
    }
    if (cellInfo.rowType == "data" && cellInfo.column.dataField === 'PropertyAreaSqft') {
        if (cellInfo.rowType == "data" && cellInfo.data.PropertyAreaSqft == null) {
            var cell = cellInfo.cellElement;
            cell.html("NA");
        }
    }
    if (cellInfo.rowType == "data" && cellInfo.column.dataField === 'StateAddress') {
        if (cellInfo.rowType == "data" && cellInfo.data.StateAddress == null) {
            var cell = cellInfo.cellElement;
            cell.html("NA");
        }
    }
    if (cellInfo.rowType == "data" && cellInfo.column.dataField === 'Accusation') {
        if (cellInfo.rowType == "data" && cellInfo.data.Accusation == null) {
            var cell = cellInfo.cellElement;
            cell.html("NA");
        }
    }
}
function ColumnChangesApplied(columns) {
    $.each(columns, function (_, element) {
        var elemheader = element.caption.replaceAll('/n/r', '<br />');
        element.caption = elemheader;
        element.headerCellTemplate = element.caption;
    });
}
function setTwoNumberDecimal(event) {
    this.value = parseFloat(this.value).toFixed(2);
}
function exportAPRMSDetails(e) {
    if (e["format"] == "pdf") {
        exportToPDF(e);
    }
    if (e["format"] == "excel") {
        exportToExcel(e);
    }
}
$("#btnAdd").on("click", function (e) {
    e.preventDefault();
    var isvalid = ValidateAllFields('dvfrmAPRMS');
    if (isvalid == '') {
        if ($(this).val() == "Add") {
            $('.pt_upld_page_frm').validate();
            if ($(".pt_upld_page_frm").valid() === true) {
                var formData = new FormData();
                formData = $(".pt_upld_page_frm").serializeArray();
                formData.push({ name: "MobileNumber", value: ($("#MobileNumber").val()) });
                formData.push({ name: "IsPropertyPurchased", value: ($('input[name="IsPropertyPurchased"]:checked').val()) });
                formData.push({ name: "AcademicYearName", value: ($("#AcademicYear option:selected").text()) });
                formData.push({ name: "BlockName", value: ($("#BlockId option:selected").text()) });
                formData.push({ name: "DistrictName", value: ($("#DistrictId option:selected").text()) });
                formData.push({ name: "DivisionName", value: ($("#DivisionId option:selected").text()) });
                formData.push({ name: "GramPanchayatName", value: ($("#GramPanchayatId option:selected").text()) });
                formData.push({ name: "PropertyName", value: ($("#PropertyId option:selected").text()) });
                formData.push({ name: "PropertyOwnerName", value: ($("#PropertyOwnerId option:selected").text()) });
                formData.push({ name: "PropertySourceName", value: ($("#PropertySourceId option:selected").text()) });
                formData.push({ name: "VillageName", value: ($("#VillageId option:selected").text()) });
                formData.push({ name: "SellerName", value: ($("#SellerName").val()) });
                formData.push({ name: "StateId", value: ($("#StateId").val()) });
                formData.push({ name: "StateName", value: ($("#StateId option:selected").text()) });
                formData.push({ name: "StateAddress", value: ($("#StateAddress").val()) });
                formData.push({ name: "AddressType", value: ($("#AddressType").val()) });
                $.ajax({
                    url: "/AddEmployeeAPRMS/SaveEmployeeAPRMSData",
                    type: 'POST',
                    data: formData,
                    success: function (response) {
                        if (response.response == "true") {
                            var propCheckpurchased = $('input[name="IsPropertyPurchased"]:checked').val();
                            if (propCheckpurchased == 'true') {
                                document.getElementById("pnlData").style.display = "block";
                                let element = document.getElementById("gridContainer");
                                let instance = DevExpress.ui.dxDataGrid.getInstance(element);
                                instance.refresh();
                                $("#divAPRMSList").show();
                                clearControlcustom();
                                clearValidations();
                            }
                            else {
                                document.getElementById("pnlData").style.display = "none";
                            }
                        }
                        else {
                            swal.fire({ title: "Warning", text: response.message, type: "warning", icon: "warning", iconColor: '#FF0000' }).then(function () {
                                clearControlcustom();
                                clearValidations();
                            });
                        }
                    },
                }).then(function () {
                    clearValidationApplicable();
                });
            }
        }
        else if ($(this).val() == "Save") {
            Swal.fire({
                title: 'Are you sure?',
                text: "Do you want to save this record?",
                type: 'warning',
                icon: "warning",
                iconColor: '#FF0000',
                showCancelButton: true,
                confirmButtonColor: '#3085D6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes'
            }).then((result) => {
                if (result.value) {
                    $("#StateAddress").removeAttr('data-val');
                    $("#StateAddress").attr('data-val', 'false');
                    var formData = new FormData();
                    formData = $(".pt_upld_page_frm").serializeArray();
                    formData.push({ name: "MobileNumber", value: ($("#MobileNumber").val()) });
                    formData.push({ name: "IsPropertyPurchased", value: ($('input[name="IsPropertyPurchased"]:checked').val()) });
                    formData.push({ name: "AcademicYearName", value: ($("#AcademicYear option:selected").text()) });
                    formData.push({ name: "BlockName", value: ($("#BlockId option:selected").text()) });
                    formData.push({ name: "DistrictName", value: ($("#DistrictId option:selected").text()) });
                    formData.push({ name: "DivisionName", value: ($("#DivisionId option:selected").text()) });
                    formData.push({ name: "GramPanchayatName", value: ($("#GramPanchayatId option:selected").text()) });
                    formData.push({ name: "PropertyName", value: ($("#PropertyId option:selected").text()) });
                    formData.push({ name: "PropertyOwnerName", value: ($("#PropertyOwnerId option:selected").text()) });
                    formData.push({ name: "PropertySourceName", value: ($("#PropertySourceId option:selected").text()) });
                    formData.push({ name: "VillageName", value: ($("#VillageId option:selected").text()) });
                    formData.push({ name: "SellerName", value: ($("#SellerName").val()) });
                    formData.push({ name: "StateId", value: ($("#StateId").val()) });
                    formData.push({ name: "StateName", value: ($("#StateId option:selected").text()) });
                    formData.push({ name: "StateAddress", value: ($("#StateAddress").val()) });
                    formData.push({ name: "AddressType", value: ($("#AddressType").val()) });
                    $.ajax({
                        url: "/AddEmployeeAPRMS/SaveEmployeeAPRMSNonPurchasedData",
                        type: 'POST',
                        data: formData,
                        success: function (response) {
                            if (response.response == "true") {
                                Swal.fire("Success", response.message, "success").then(function () {
                                    var propCheckpurchased = $('input[name="IsPropertyPurchased"]:checked').val();
                                    if (propCheckpurchased == 'true') {
                                        document.getElementById("pnlData").style.display = "block";
                                        let element = document.getElementById("gridContainer");
                                        let instance = DevExpress.ui.dxDataGrid.getInstance(element);
                                        instance.refresh();
                                        $("#divAPRMSList").show();
                                        clearControlcustom();
                                        clearValidations();
                                    }
                                    else {
                                        document.getElementById("pnlData").style.display = "none";
                                        window.location.reload();
                                    }
                                });
                            }
                            else {
                                swal.fire({ title: "Warning", text: response.message, type: "warning", icon: "warning", iconColor: '#FF0000' }).then(function () {
                                    //clearControlcustom();
                                    window.location.reload();
                                });
                            }
                        },
                    });
                }
            });
        }
        else {
            Swal.fire({
                title: 'Are you sure?',
                text: "Do you want to update this record?",
                type: 'warning',
                icon: "warning",
                iconColor: '#FF0000',
                showCancelButton: true,
                confirmButtonColor: '#3085D6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes'
            }).then((result) => {
                if (result.value) {
                    var formData = new FormData();
                    formData = $(".pt_upld_page_frm").serializeArray();
                    formData.push({ name: "MobileNumber", value: ($("#MobileNumber").val()) });
                    formData.push({ name: "IsPropertyPurchased", value: ($('input[name="IsPropertyPurchased"]:checked').val()) });
                    formData.push({ name: "AcademicYearName", value: ($("#AcademicYear option:selected").text()) });
                    formData.push({ name: "BlockName", value: ($("#BlockId option:selected").text()) });
                    formData.push({ name: "DistrictName", value: ($("#DistrictId option:selected").text()) });
                    formData.push({ name: "DivisionName", value: ($("#DivisionId option:selected").text()) });
                    formData.push({ name: "GramPanchayatName", value: ($("#GramPanchayatId option:selected").text()) });
                    formData.push({ name: "PropertyName", value: ($("#PropertyId option:selected").text()) });
                    formData.push({ name: "PropertyOwnerName", value: ($("#PropertyOwnerId option:selected").text()) });
                    formData.push({ name: "PropertySourceName", value: ($("#PropertySourceId option:selected").text()) });
                    formData.push({ name: "VillageName", value: ($("#VillageId option:selected").text()) });
                    formData.push({ name: "APRMSId", value: (id) });
                    formData.push({ name: "AprmsUniqueId", value: (UniqueId) });
                    formData.push({ name: "SellerName", value: ($("#SellerName").val()) });
                    formData.push({ name: "StateId", value: ($("#StateId").val()) });
                    formData.push({ name: "StateName", value: ($("#StateId option:selected").text()) });
                    formData.push({ name: "StateAddress", value: ($("#StateAddress").val()) });
                    formData.push({ name: "AddressType", value: ($("#AddressType").val()) });
                    $.ajax({
                        url: "/AddEmployeeAPRMS/UpdateEmployeeAPRMSData",
                        type: 'POST',
                        data: formData,
                        success: function (response) {
                            if (response.response == "true") {
                                Swal.fire("Success", response.message, "success").then(function () {
                                    var propCheckpurchased = $('input[name="IsPropertyPurchased"]:checked').val();
                                    if (propCheckpurchased == 'true') {
                                        document.getElementById("pnlData").style.display = "block";
                                        let element = document.getElementById("gridContainer");
                                        let instance = DevExpress.ui.dxDataGrid.getInstance(element);
                                        instance.refresh();
                                        $("#divAPRMSList").show();
                                        clearControlcustom();
                                        clearValidations();
                                        $("#btnAdd").val('Add');                                      
                                    }
                                });
                            }
                            else {
                                swal.fire({ title: "Warning", text: response.message, type: "warning", icon: "warning", iconColor: '#FF0000' }).then(function () {
                                    clearControlcustom();         
                                    clearValidations();
                                });
                            }
                        },
                    });
                }
            });
        }
    }
    else {
        return false;
    }
});

$('input[type=radio][name=IsPropertyPurchased]').change(function () {
    if (this.value == 'true') {
        var btnArea = $('#dvSubmitArea');
        btnArea.detach().appendTo('#dvSubmitAreaParent');
        applyValidationControl('dvPropertyClaimsValues');
        $('#dvPropertyClaimsValues').show();
        $('#btnAdd').val('Add');
        clearControlcustom();
        $.ajax({
            url: "/AddEmployeeAPRMS/GetAPRMSCountDetails",
            type: 'GET',
            success: function (response) {
                if (response.response == "true") {
                    document.getElementById("pnlData").style.display = "block";
                }
                else {
                    document.getElementById("pnlData").style.display = "none";
                }
            },
        }).done(function () {
            clearValidationApplicable();
        });

    }
    else if (this.value == 'false') {
        var btnArea = $('#dvSubmitArea');
        btnArea.detach().appendTo('#dvnonApplicableSubmit');
        removeValidationControl('dvPropertyClaimsValues');
        $('#dvPropertyClaimsValues').hide();
        clearControlcustom();
        $('#btnAdd').val('Save');
        displayControls('dvstateAddress', 'no', 'no');
        document.getElementById("pnlData").style.display = "none";
        clearValidationApplicable();
    }
});
$("#btnFinalAdd").on("click", function (e) {
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to save this record?",
        type: 'warning',
        icon: "warning",
        iconColor: '#FF0000',
        showCancelButton: true,
        confirmButtonColor: '#3085D6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes'
    }).then((result) => {
        if (result.value) {
            $.ajax({
                url: "/AddEmployeeAPRMS/SaveEmployeeFinalAPRMSData",
                type: 'POST',
                success: function (response) {
                    if (response.response == "true") {
                        Swal.fire("Success", response.message, "success").then(function () {
                            var propCheckpurchased = $('input[name="IsPropertyPurchased"]:checked').val();
                            if (propCheckpurchased == 'true') {
                                document.getElementById("pnlData").style.display = "block";
                                let element = document.getElementById("gridContainer");
                                let instance = DevExpress.ui.dxDataGrid.getInstance(element);
                                instance.refresh();
                                $("#divAPRMSList").show();
                                window.location.reload();
                            }
                            else {
                                document.getElementById("pnlData").style.display = "none";
                            }
                        })
                    }
                    else {
                        swal.fire({ title: "Warning", text: response.message, type: "warning", icon: "warning", iconColor: '#FF0000' }).then(function () {
                            window.location.reload();
                        });
                    }
                },
            });
        }
    });
});
function exportToExcel(e) {
    var workbook = new ExcelJS.Workbook();
    var worksheet = workbook.addWorksheet('EmployeeAPRMSDetails');
    DevExpress.excelExporter.exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        topLeftCell: { row: 4, column: 1 },
        autoFilterEnabled: true,
        customizeCell: (options) => {
            const { gridCell, excelCell } = options;
            if (gridCell.rowType === 'header') {
                var text = gridCell.column.caption;
                gridCell.column.caption = text.replace('<br/>', '\n').replace('<br />', '\n');
                excelCell._value.model.value = text.replace('<br/>', '\n').replace('<br />', '\n');
            }
            if (gridCell.rowType === 'data') {
                let position = gridCell.column.caption.search('Sr.No.');
                if (position > -1) {
                    kk = kk + 1;
                    excelCell.value = kk + '';
                }
            }
            excelCell.alignment = { wrapText: true };
        }
    }).then(function (dataGridRange) {
        var headerRow = worksheet.getRow(2);
        headerRow.height = 30;
        worksheet.mergeCells(2, 1, 2, 23);
        headerRow.getCell(1).value = 'Annual Property Return Report';
        headerRow.getCell(1).font = { name: 'Segoe UI Light', size: 22 };
        headerRow.getCell(1).alignment = { horizontal: 'center' };
    }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'EmployeeAPRMSDetails.xlsx');
            kk = 0;
        });
    });
}
function exportToPDF(e) {
    const doc = new jspdf.jsPDF('l', 'mm', [300, 210]);
    const lastPoint = { x: 0, y: 0 };
    DevExpress.pdfExporter.exportDataGrid({
        jsPDFDocument: doc,
        component: e.component,
        topLeft: { x: 1, y: 15 },
        columnWidths: [20, 20, 40, 30, 40, 80, 20, 20, 20],
        customDrawCell({ rect }) {
            if (lastPoint.x < rect.x + rect.w) {
                lastPoint.x = rect.x + rect.w;
            }
            if (lastPoint.y < rect.y + rect.h) {
                lastPoint.y = rect.y + rect.h;
            }
        },
        customizeCell: (options) => {
            const { gridCell, pdfCell } = options;
            if (gridCell.rowType === 'data') {
                if (gridCell.column.DataField === 'Sr. No.') {
                    k = k + 1;
                    pdfCell.text = k + '';
                }
            }
        }
    }).then(() => {
        const header = 'Employee APRMS Details';
        const pageWidth = doc.internal.pageSize.getWidth();
        doc.setFontSize(20);
        doc.setTextColor('Green');
        const headerWidth = doc.getTextDimensions(header).w;
        doc.text(header, (pageWidth - headerWidth) / 2, 20);
        const footer = ' www.https://hrms.dpimp.in/ ';
        doc.setFontSize(12);
        doc.setTextColor('blue');
        const footerWidth = doc.getTextDimensions(footer).w;
        doc.text(footer, (lastPoint.x - footerWidth), lastPoint.y + 5);
        doc.save('EmployeeAPRMSDetails.pdf');
    });
}
function clearControl() {
    $('.pt_upld_page_frm').find('input:text, input:password, input:file,.number,.date, select, textarea,input:checkbox')
        .each(function () {
            var ctrl = $(this).attr('type');
            if (ctrl == 'checkbox') {
                $(this).trigger('click');
            }
            $(this).val('');
            if (ctrl != 'date') {
                $(this).trigger('change');
            }
        });
}
function clearControlcustom() {
    $('#dvPropertyClaimsValues').find('input:text, input:password, input:file,.number,.date, select, textarea,input:checkbox')
        .each(function () {
            var ctrl = $(this).attr('type');
            if (ctrl == 'checkbox') {
                $(this).trigger('click');
            }
            $(this).val('');
            if (ctrl != 'date') {
                $(this).trigger('change');
            }
        });
    $('#AcademicYear').val('').trigger('change');
    $('#IncrementDate').val('');
    $('#AnnualIncomeofProperty').val('');
    $('#AnnualIncomeofProperty').val('0');
}
function ValidateAllFields(control) {
    var div = document.getElementById(control);
    var isvalid = ''
    $(div).find('input:text, input:password, input:file,.number,.date, select, textarea')
        .each(function () {
            var valid = $(this).attr('data-val')
            if (($(this).val() == '') && valid == 'true') {
                var spn = $(this).closest('.form-group').find('.text-danger');
                spn.text('Field is required.');
                isvalid += spn.text('Field is required.');
            }
            else {
                var spn = $(this).closest('.form-group').find('.text-danger');
                spn.text('');
            }
        });
    return isvalid;
}

function ValidateAllFieldsbyControl(ths) {
    var valid = ths.attr('data-val')
    if ((ths.val() == '') && valid == 'true') {
        var spn = ths.parent().find('.text-danger');
        spn.text('Field is required.');
    }
    else {
        var spn = ths.parent().find('.text-danger');
        spn.text('');
    }
}
function removeValidationControl(control) {
    var div = document.getElementById(control);
    var isvalid = ''
    $(div).find('input:text, input:password, input:file,.number,.date, select, textarea')
        .each(function () {
            var attr = $(this).attr('data-val');
            if (typeof attr !== 'undefined' && attr !== false) {
                var valid = $(this).removeAttr('data-val');
                var valid = $(this).attr('data-val', 'false');
            }
        });
}
function applyValidationControl(control) {
    var div = document.getElementById(control);
    var isvalid = ''
    $(div).find('input:text, input:password, input:file,.number,.date, select, textarea')
        .each(function () {
            var attr = $(this).attr('data-val');
            if (typeof attr !== 'undefined' && attr !== false) {
                var valid = $(this).removeAttr('data-val');
                var valid = $(this).attr('data-val', 'true');
            }
        });
}
function checkAcademicYearExistorNot(ths) {
    $.ajax({
        url: "/AddEmployeeAPRMS/CheckEmployeeAprExists",
        data: { yearID: ths },
        type: 'POST',
        success: function (response) {
            if (response.response == "true") {
                swal.fire({ title: "Warning", text: response.message, type: "warning", icon: "warning", iconColor: '#FF0000' });  
            }
        },
    });
}
function clearValidations() {
    var isvalid = ''
    $('#dvPropertyClaimsValues').find('input:text, input:password, input:file,.number,.date, select, textarea')
        .each(function () {          
                var spn = $(this).closest('.form-group').find('.text-danger');
                spn.text('');          
        });
    return isvalid;
}
function clearValidationApplicable() {
    var isvalid = '';
    $('#dvfrmAPRMS').find('input:text, input:password, input:file,.number,.date, select, textarea')
        .each(function () {
            var spn = $(this).closest('.form-group').find('.text-danger');
            spn.text('');
        });
    return isvalid;
}