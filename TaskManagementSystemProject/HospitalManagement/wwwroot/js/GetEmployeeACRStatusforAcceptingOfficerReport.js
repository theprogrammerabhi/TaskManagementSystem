var k = 0;
var kk = 0;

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
function exportEmployeeStatusDetails(e) {
    if (e["format"] == "pdf") {
        exportToPDFCustom();
    }
    if (e["format"] == "excel") {
        exportToExcel(e);
    }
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
        headerRow.getCell(1).value = 'Annual Confidential Report';
        headerRow.getCell(1).font = { name: 'Segoe UI Light', size: 22 };
        headerRow.getCell(1).alignment = { horizontal: 'center' };
    }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'EmployeeACRDetails.xlsx');
            kk = 0;
        });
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
function ColumnChangesApplied(columns) {
    $.each(columns, function (_, element) {
        var elemheader = element.caption.replaceAll('/n/r', '<br/>');
        element.caption = elemheader;
        element.headerCellTemplate = element.caption;
    });
}
function NullifyCheck(ths) {
    if (ths == null) {
        return "nil";
    }
    else {
        return ths;
    }
}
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
function myCustomViewDoc(cellElement, cellInfo) {
    var id = cellElement.row["data"]["AcrId"];
    var dt = { Id: id };
    $('#exampleModalLabel1').show();
    $("#exampleModalLabel1").html("");
    $("#modalbody").html("");
    $.ajax({
        url: "/Rpt_EmployeeAnnualConfidential/ViewEmpInfo",
        type: "get",
        async: false,
        data: dt,
        success: function (empdt) {
                var sb = new StringBuilder();
                sb.append(empdt.message);
                $("#modalbody").append(sb.toString());
                var sb1 = new StringBuilder();
                sb1.append("<button type='button' class='btn btn-primary' onclick='printModalContent(\"modalbody\");'>Print</button><button type='button' class='btn btn-secondary' data-bs-dismiss='modal'>Close</button>");
                $(".modal-body > .modal-footer").html("");
                $(".modal-footer").html(sb1.toString());
                sb.clear();
                sb1.clear();
                $("#viewModel").modal("show");
        }
    });
}

function myCustomViewFillReview(cellElement, cellInfo) {
    var id = cellElement.row["data"]["AcrId"];
    var dt = { Id: id };
    $("#modalbody").html("");
    $.ajax({
        url: "/Rpt_ReportingOfficerConfidential/ViewEmpInfo",
        type: "get",
        async: false,
        data: dt,
        success: function (empdt) {
            if (empdt != null) {
            $("#modalbody").html("");
            $("#exampleModalLabel2").html("");
            $("#exampleModalLabel2").html("<h3 class='modal-title fw-bold ms-3' id='exampleModalLabel'>EMPLOYEE  ACR FORM</h3><button type='button' class='btn-close' data-bs-dismiss='modal' aria-label='Close'></button>");
            var sb = new StringBuilder();
            sb.append(empdt.message.toString())
            $("#modalbody").html(sb.toString());
            $(".modal-footer").html("");
            var sb1 = new StringBuilder();
            sb1.append("<button type='button' class='btn btn-primary' onclick='printModalContent(\"modalbody\");'>Print</button><button type='button' class='btn btn-secondary' data-bs-dismiss='modal'>Close</button>");
            $(".modal-body > .modal-footer").html("");
            $(".modal-footer").html(sb1.toString());
            sb.clear();
            sb1.clear();
                $("#viewModel").modal("show");
            }
            else {
                swal.fire({ title: "Warning", text: "Record not Updated", type: "warning", icon: "warning", iconColor: '#FF0000' });
            }
        }
    });
}
function dateConversion(date) {
    var day = ("0" + date.getDate()).slice(-2);
    var month = ("0" + (date.getMonth() + 1)).slice(-2);
    var actualDate = (day) + "-" + (month) + "-" + date.getFullYear();
    return actualDate;
}
function myCustomViewAcceptingReviw(cellElement, cellInfo) {
    var id = cellElement.row["data"]["AcrId"];
    var dt = { Id: id };
    $("#modalbody").html("");
    $(".modal-footer").html("");
    $.ajax({
        url: "/Rpt_AcceptingOfficerConfidential/ViewEmpInfo",
        type: "get",
        async: false,
        data: dt,
        success: function (empdt) {
            if (empdt !== null && empdt !== undefined && empdt !== "null") {
                var sb = new StringBuilder();
                sb.append(empdt.message);
                $("#modalbody").append(sb.toString());
                var sb1 = new StringBuilder();
                sb1.append("<button type='button' class='btn btn-primary' onclick='printModalContent(\"modalbody\");'>Print</button><button type='button' class='btn btn-secondary' data-bs-dismiss='modal'>Close</button>");
                $(".modal-body > .modal-footer").html("");
                $(".modal-footer").html(sb1.toString());
                sb.clear();
                sb1.clear();
                $("#viewModel").modal("show");
            }
            else {
                swal.fire({ title: "Warning", text: "Employee Record not yet updated !", type: "warning", icon: "warning", iconColor: '#FF0000' });
            }
        }
    });

}
function printModalContent(modalId) {
    var modalContent = document.querySelector('#' + modalId + ' .modal-body').cloneNode(true);
    document.body.innerHTML = modalContent.innerHTML;
    window.print();
    window.location.reload();
}