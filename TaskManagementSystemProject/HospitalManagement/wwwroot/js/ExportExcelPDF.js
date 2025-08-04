
// Export  Funxtion Start
    window.jsPDF = window.jspdf.jsPDF;
    function IsVisible(e) {

        return e.row.data.IsActive;
    }

    var k = 0;
    var kk = 0;
    function dataGrid_rowIndex_cellTemplate(element, info) {
        var pageIndex = info.component.pageIndex();
        var pageSize = info.component.pageSize();
        var rowIndex = info.rowIndex + 1 + (pageIndex * pageSize);
        element.html(rowIndex);
    }
    $(document).ready(function () {
        // Move the pager to the top of the grid
        var pager = $('#gridContainer .dx-pager');
        pager.detach().prependTo('#gridContainer');
    });
    function onInitNewRow(e) {
        //newRowIsAdded = true;
        //currentGridInstance = e.component.instance();
        e.component.option('newRowIsAdded', true);
    }

    function onRowRemoved(e) {
        e.component.repaint();
    }

    function onRowRemoving(e) {
        e.component.repaint();
    }

    function slNoTemplate(cellElement, cellInfo) {
        var i;
        var shouldStop = false;

        var newRowIsAdded = cellInfo.component.option('newRowIsAdded');

        // start counting according to which page we're currently on
        var dataIndex = cellInfo.component.pageIndex() * cellInfo.component.pageSize();

        var rows = cellInfo.component.getVisibleRows();
        if (cellInfo.row.inserted) {
            cellElement.text((cellInfo.rowIndex + 1).toString());
            dataIndex++;
        } else {
            for (i = 0; !shouldStop && i < rows.length; i++) {
                if (rows[i].rowType === "data") {
                    dataIndex++;
                }
                shouldStop = (rows[i].key === cellInfo.key);
            }
            //cellElement.text(dataIndex);

            // set the current row's # to the master row index
            cellElement.text(dataIndex);
        }
        if (newRowIsAdded) {
            //newRowIsAdded = false;
            cellInfo.component.option('newRowIsAdded', false);
            cellInfo.component.repaint();
        }
    }

    function cellTemplate(container, options) {
        const noBreakSpace = '\u00A0';
        const text = (options.value || []).map((element) => element.Name).join(', ');
        container.text(text || noBreakSpace).attr('title', text);
    }

function exportToExcel(e, TopHeading, lastCellRange ) {
        var workbook = new ExcelJS.Workbook();
        var worksheet = workbook.addWorksheet(TopHeading);
        kk = 0;
        // Add the heading at the top
    worksheet.mergeCells('A1', lastCellRange); // Adjust the range as needed
        worksheet.getCell('A1').value = TopHeading; // Set your heading text
        worksheet.getCell('A1').font = { size: 16, bold: true }; // Customize the font as needed
        worksheet.getCell('A1').alignment = { vertical: 'middle', horizontal: 'center' }; // Center the heading

        // Start the data export from the second row
        DevExpress.excelExporter.exportDataGrid({
            component: e.component,
            worksheet: worksheet,
            topLeftCell: { row: 2, column: 1 }, // Export data starting from the second row
            autoFilterEnabled: true,

            customizeCell: (options) => {
                const { gridCell, excelCell } = options;
                if (gridCell.rowType === 'data') {
                    if (gridCell.column.dataField === 'Sr.No.') {
                        kk = kk + 1;
                        excelCell.value = kk + '';
                    }

                    if (gridCell.column.dataField === 'IsActive') {
                        excelCell.value = gridCell.data.IsActive ? 'Active' : 'Inactive';
                    }
                }
            }
        }).then(function () {
            workbook.xlsx.writeBuffer().then(function (buffer) {
                saveAs(new Blob([buffer], { type: 'application/octet-stream' }), TopHeading+'.xlsx');
            });
        });
    }


