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
var id = '';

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
function myCustomView(cellElement, cellInfo) {
    debugger;
    id = cellElement.row["data"]["APRMSId"];
    var fin = cellElement.row["data"]["AcademicYearName"];
    var dt = { Id: id, AcademicYear: fin };
    $('#exampleModalLabel1').show();
    $("#exampleModalLabel1").html("");
    $("#modalbody1").html("");    
    $.ajax({
        url: "/EmployeeAPRMSReportPrint/ViewEmpInfo",
        type: 'GET',
        async: false,
        data: dt,
        success: function (response) {
            if (response != null) {
                var sb = new StringBuilder();
                if (response.message != "0" && response.message != null && response.message != undefined) {
                    $("#modalbody1").removeAttr('style');
                    document.styleSheets[0].cssRules[0].conditionText = "";
                }
                else {
                    $("#modalbody1").removeAttr('style');
                    $("#modalbody1").attr("style", "background-image: url('../img/notApplicable2.jpg');background-repeat: no-repeat;background-size: cover;");
                    /*document.styleSheets[0].cssRules[0].conditionText = "content:url('../img/notApplicable2.jpg');background-repeat: no-repeat;background-size: cover;";*/
                }
                sb.append(response.response);
                $('#modalbody1').html(sb.toString());
                sb.clear();              
                $("#viewModel1").modal("show");
            }
        },
        error: function (response) {
            swal.fire({ title: "Warning", text: "Request cannot forwarded to self", type: "warning", icon: "warning", iconColor: '#FF0000' });
        }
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
function printModalContent(modalId) {
        setTimeout(function () { 
            var modalContent = document.querySelector('#' + modalId + ' .modal-body').cloneNode(true);        
            document.body.innerHTML = modalContent.innerHTML
            window.print();
            window.location.reload();
        }, 500);
}
document.addEventListener('keydown', function (event) {
    if (event.ctrlKey && event.key === 'p') {
        event.preventDefault();
        var activeModal = document.querySelector('.modal.show');
        if (activeModal) {
            var modalId = activeModal.getAttribute('id');
            printModalContent(modalId);
        }
    }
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