var k = 0;
var kk = 0;
var selectedGrievance = [];
function StringBuilder(value) {
    this.strings = new Array();
    this.append(value);
}
StringBuilder.prototype.append = function (value) {
    if (value) {
        this.strings.push(value);
    }
}

StringBuilder.prototype.clear = function () {
    this.strings.length = 0;
}

StringBuilder.prototype.toString = function () {
    return this.strings.join("");
}
function UpdateEmployeeACRDetails() {
    debugger;
    var isValid = ValidateAllFieldsEditACR('dvEditEmployeeACR');
    if (isValid == '') {
        formData = $("#frmEditEmployeeACR").serializeArray();
        formData.push({ name: "DesignationId", value: ($("#DesignationId").val()) });
        formData.push({ name: "BlockId", value: ($("#BlockId").val()) });
        formData.push({ name: "DesignationName", value: ($("#DesignationId option:selected").text()) });
        formData.push({ name: "FinancialYear", value: ($("#FinancialYear").val()) });
        formData.push({ name: "FinancialYearName", value: ($("#FinancialYear option:selected").text()) });
        $.ajax({
            url: "/EmployeeApplyACR/GetEmployeeACRStatus",
            type: 'POST',
            data: formData,
            beforeSend: function () {
                swal.fire({
                    html: '<h5>...Updating Records...</h5>',
                    showConfirmButton: false,
                    onRender: function () {
                        $('.swal2-content').prepend(sweet_loader);
                    }
                });
            },
            success: function (response) {
                if (response.response == "true") {
                    Swal.fire("Success", response.message, "success").then(function () {
                        $("#EditACRViewModal").modal("hide");
                    });
                }
                else {
                    swal.fire({ title: "Warning", text: response.message, type: "warning", icon: "warning", iconColor: '#FF0000' });
                }
            },
            // cache: false,
            // contentType: false,
            // processData: false
        });
    }
    // });
}
function dataGrid_rowIndex_cellTemplate(element, info) {
    var pageIndex = info.component.pageIndex();
    var pageSize = info.component.pageSize();
    var rowIndex = info.rowIndex + 1 + (pageIndex * pageSize);
    element.html(rowIndex);
}
$(document).ready(function () {
    var pager = $('#gridContainer .dx-pager');
    pager.detach().prependTo('#gridContainer');
});
// function onCellPrepared(e) {
//     if (e.rowType === 'header') e.cellElement.addClass('th')
// }
function EditEmployeeACR(cellElement, cellInfo) {
    id = cellElement.row["data"]["AcrId"];
    $.ajax({
        url: "/EmployeeApplyACR/GetEmployeeACRDetailsforEdit",
        type: 'POST',
        data: { acrId: id },
        async: false,
        success: function (response) {
            $("#dvEditEmployeeACR").html(response);
            $("#EditACRViewModal").modal("show");
            ChangeSettings('EditACRViewModal');
        },
        error: function (response) {
            
        }
    });
}
function PasstoReportingOfficer(cellElement, cellInfo) {
    id = cellElement.row["data"]["AcrId"];
    empId = cellElement.row["data"]["EmployeeId"];
    $('#hdnGvId').val(id);
    $('#hdnEmployeeId').val(empId);
    $('#exampleModalLabel2').html('');
    $('#exampleModalLabel2').hide();
    $('#modalbody1').html('');
    $('#exampleModalLabel1').removeAttr('style');
    $.ajax({
        url: "/EmployeeApplyACR/GetPasstoReportingOfficerDetails",
        type: 'GET',  
        async: false,
        success: function (response) {
            if (response != null) {
                var sb = new StringBuilder();
                sb.append(response.response);
                $('#modalbody1').html(sb.toString());
                $("#viewModel1").modal("show");
                $(".modal-footer:last").hide();
            }        
        },
        error: function (response) {
            swal.fire({ title: "Warning", text: "Request cannot forwarded to self", type: "warning", icon: "warning", iconColor: '#FF0000' });
        }
    });

}
function ValidateAllFields(control) {
    var div = document.getElementById(control);
    var isvalid = ''
    $(div).find('input:text, input:password, input:file,.number,.date, select, textarea')
        .each(function () {
            var valid = $(this).attr('data-val')
            if (($(this).val() == '' || $(this).val() == '0' || $(this).val().trim().length == 0) && valid == 'true') {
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
$(document).on("focusout", '[id$=PopAcceptingOfficerUniqueId]', function (e) {
    $('#AcceptingOfficerName').val('');
    $('#AcceptingOfficerSankulCode').val('');
    if ($(this).val() != "" && $(this).val() != undefined && $(this).val().trim().length != 0) {
        $.ajax({
            url: "/EmployeeApplyACR/GetReportingOfficerDetails",
            type: 'POST',
            data: { unqueId: $(this).val() },
            success: function (response) {
                if (response != null) {
                    document.getElementById('OfficerName').style.display = "block";
                    document.getElementById('SankulCode').style.display = "block";
                    document.getElementById('btn1').style.display = "block";
                    if (response?.Text != null && response?.Text != undefined)
                        $("#AcceptingOfficerName").val(response.Text);
                    if (response?.Value != null && response?.Value != undefined)
                        $("#AcceptingOfficerSankulCode").val(response.Value);
                    if ($("#AcceptingOfficerSankulCode").val() == '-' && $("#AcceptingOfficerSankulCode").val() != undefined && $("#AcceptingOfficerSankulCode").val() != null) {
                        $("#AcceptingOfficerSankulCode").val('');
                    }
                }
                else {
                    swal.fire({ title: "Warning", text: "Incorrect Employee UniqueId", type: "warning", icon: "warning", iconColor: '#FF0000' });
                }
            },
            error: function (response) {
                swal.fire({ title: "Warning", text: "Request cannot forwarded to self", type: "warning", icon: "warning", iconColor: '#FF0000' });
            }
        });
    }
    else {
        swal.fire({ title: "Warning", text: "Please fill required fields", type: "warning", icon: "warning", iconColor: '#FF0000' });
    }
});
$(document).on('click', '[id$=saveButton]', function () {
    var isValid = ValidateAllFields('dvapproverdetails');
    if (isValid == '') {
        $("#frmAcceptingOfficerDetails").validate();
        if ($("#frmAcceptingOfficerDetails").valid() === true) {
            $.ajax({
                url: "/EmployeeApplyACR/RequestForwardingtoReportingOfficer",
                type: 'POST',
                data: { reportingOfficerUniqueId: $("#PopAcceptingOfficerUniqueId").val().trim(), GvId: $("#hdnGvId").val().trim() },
                success: function (response) {
                    if (response.response == "True") {
                        swal.fire("Success", response.message, "success").then(function () {
                            window.location.reload();
                        });
                    }
                    else {
                        swal.fire({ title: "Warning", text: response.message, type: "warning", icon: "warning", iconColor: '#FF0000' });
                    }
                },
                error: function (response) {
                    
                }
            });

        }
    }
});
function ColumnChangesApplied(columns) {
    $.each(columns, function (_, element) {
        var elemheader = element.caption.replaceAll('/n/r', '<br/>');
        element.caption = elemheader;
        element.headerCellTemplate = element.caption;
    });
}
function clearControl(ctrlArea) {
    $('#' + ctrlArea).find('input:text, input:password, input:file,.number,.date, select, textarea,input:checkbox')
        .each(function () {
            var ctrl = $(this).attr('type');
            if (ctrl == 'checkbox') {
                $(this).trigger('click');
            }
            var valid = $(this).val('');
        });
}
function exportEmployeeStatusDetails(e) {
    if (e["format"] == "pdf") {
        //  exportToPDF(e);
        exportToPDFCustom();
    }
    if (e["format"] == "excel") {
        exportToExcel(e);
    }
}
function dateConversion(date) {
    var day = ("0" + date.getDate()).slice(-2);
    var month = ("0" + (date.getMonth() + 1)).slice(-2);
    var actualDate = date.getFullYear() + "-" + (month) + "-" + (day);
    return actualDate;
}
function myCustomViewDoc(cellElement, cellInfo) {
    id = cellElement.row["data"]["AcrId"];
    var dt = { Id: id };
    $("#exampleModalLabel1").html("");
    $("#dvAcrDetails").html("");
    $("#exampleModalLabel1").html("<h3 class='modal-title fw-bold ms-3' id='exampleModalLabel'>Employee ACR Form</h3><button type='button' class='btn-close' data-bs-dismiss='modal' aria-label='Close'></button>");
    $.ajax({
        url: "/EmployeeApplyACR/ViewEmpInfo",
        type: "get",
        async: false,
        data: dt,
        success: function (empdt) {
            empDetail = JSON.parse(empdt.response.Value);
            var sb = new StringBuilder();
            $('#popAcademicYear').val(empDetail.FinancialYear);
            $('#popEmployeeName').val(empDetail.EmployeeName);
            $('#popDesignationId').val(empDetail.DesignationId);
            $('#popEmpUniqueId').val(empDetail.EmpUniqueId);
            $('#popDOB').val(dateConversion(new Date(empDetail.DOB)));
            $('#popBlockId').val(empDetail.BlockId);
            $('#popOfficeNameandCode').val(empDetail.OfficeNameandCode);
            $('#popFirstPostingDesignation').val(empDetail.FirstPostingDesignation);
            $('#popPromotionDatecurrent').val(dateConversion(new Date(empDetail.PromotionDate)));
            $('#popPostingDate').val(dateConversion(new Date(empDetail.PostingDate)));
            $('#popPromotionDate').val(dateConversion(new Date(empDetail.PostingDate)));
            $('#popAnnualPropertyReturnDate').val(dateConversion(new Date(empDetail.AnnualPropertyReturnDate)));
            sb.append(empdt.message);
            $("#dvAcrDetails").append(sb.toString());
            sb.clear();
            $("#viewModel").modal("show");
            ChangeSettings('dvAcrDetails');
        }
    });
}
function ChangeSettings(control) {
    var div = document.getElementById(control);
    $(div).find('textarea')
        .each(function () {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
}
function exportToExcel(e) {
    var workbook = new ExcelJS.Workbook();
    var worksheet = workbook.addWorksheet('EmployeeACRDetails');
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
                let position = gridCell.column.caption.search('S.No.');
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
        worksheet.mergeCells(2, 1, 2, 6);
        headerRow.getCell(1).value = 'Annual Confidential Status Report';
        headerRow.getCell(1).font = { name: 'Segoe UI Light', size: 22 };
        headerRow.getCell(1).alignment = { horizontal: 'center' };
    }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'EmployeeACRDetails.xlsx');
            kk = 0;
        });
    });
}
function autoResize(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = (textarea.scrollHeight) + 'px';
}
function NullifyCheck(ths) {
    if (ths == null) {
        return "nil";
    }
    else {
        return ths;
    }
}
function exportToPDF(e) {
    const doc = new jspdf.jsPDF('l', 'mm', [300, 210]);
    const font = "~/assets/customfonts/sarala-regular.ttf";
    doc.addFont(font, "sarala-regular", "normal");
    const lastPoint = { x: 0, y: 0 };
    DevExpress.pdfExporter.exportDataGrid({
        jsPDFDocument: doc,
        component: e.component,
        autoTableOptions: {
            styles: {
                font: 'sarala-regular'
            }
        },
        topLeft: { x: 1, y: 15 },
        columnWidths: [15, 40, 40, 40, 40, 40, 20, 30, 30],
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
                if (gridCell.column.caption === 'Sr. No.') {
                    k = k + 1;
                    pdfCell.text = k + '';
                }
            }
        }
    }).then(() => {
        const header = 'Employee ACR Details';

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
        doc.save('EmployeeACRDetails.pdf');

    });
}

function exportToPDFCustom() {
    $("#pnlData table").removeAttr("style");
    $("#pnlData table").attr("style", "border: 1px solid black;border-style:solid;");
    var filename = "EmployeeACR";
    var tableString = "<div class='col-md-12' style='text-align: center;'><h1>" + filename + "</h1></div>";
    tableString += $('#gridContainer').html().replace('Loading...', '');
    tableString += "<div class='col-md-12' style='text-align: right;'><a href='www.https://hrms.dpimp.in'>www.https://hrms.dpimp.in</a></div>";
    $.ajax({
        type: "POST",
        url: "/EmployeeApplyACR/createPdf",
        data: { html: tableString, filename: filename },
        xhrFields: {
            responseType: 'blob'
        },
        success: function (blob, status, xhr) {
            var filename = "";
            var disposition = xhr.getResponseHeader('Content-Disposition');
            if (disposition && disposition.indexOf('attachment') !== -1) {
                var filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                var matches = filenameRegex.exec(disposition);
                if (matches != null && matches[1]) filename = matches[1].replace(/['"]/g, '');
            }
            if (typeof window.navigator.msSaveBlob !== 'undefined') {
                window.navigator.msSaveBlob(blob, filename);
            } else {
                var URL = window.URL || window.webkitURL;
                var downloadUrl = URL.createObjectURL(blob);

                if (filename) {
                    var a = document.createElement("a");
                    if (typeof a.download === 'undefined') {
                        window.location.href = downloadUrl;
                    } else {
                        a.href = downloadUrl;
                        a.download = filename;
                        document.body.appendChild(a);
                        a.click();
                    }
                } else {
                    window.location.href = downloadUrl;
                }
                setTimeout(function () { URL.revokeObjectURL(downloadUrl); }, 100);
            }
        }
    });
}
function ValidateAllFieldsEditACR(control) {
    debugger;
    var div = document.getElementById(control);
    var isvalid = ''
    $(div).find('input:text, input:password, input:file,.number,.date, select, textarea,.number')
        .each(function () {
            debugger;
            var imvalid = $(this).attr('class');
            var valid = imvalid.search('required');
            if (valid >= 0) {
                debugger;
                var ctrvalue = $(this).val();
                if (($(this).val() == '' || $(this).val() ==undefined) && valid >= 0) {
                    var spn = $(this).parent().find('.field-validation-valid');
                    spn.text('Field is required.');
                    isvalid += spn.text('Field is required.');
                }
                else {
                    var spn = $(this).parent().find('.field-validation-valid');
                    spn.text('');
                }           
            }
            else {
                var spn = $(this).parent().find('.field-validation-valid');
                spn.text('');
            }
           
        });
    return isvalid;
}
