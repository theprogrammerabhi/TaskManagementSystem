var k = 0;
var kk = 0;
var selectedGrievance = [];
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
function ValidateAllFields(control) {
    var div = document.getElementById(control);
    var isvalid = ''
    $(div).find('input:text, input:password, input:file,.number,.date, select, textarea')
        .each(function () {
            var valid = $(this).attr('data-val')
            if (($(this).val() == '' || $(this).val() == '0') && valid == 'true') {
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
function ChangeSettings(control) {
    var div = document.getElementById(control);
    $(div).find('textarea')
        .each(function () {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
}
function myCustomViewFillReview(cellElement, cellInfo) {
    id = cellElement.row["data"]["AcrId"];
    empId = cellElement.row["data"]["EmployeeId"];
    empName = cellElement.row["data"]["EmployeeName"];
    $('#hdnGvId').val(id);
    $('#hdnEmployeeId').val(empId);
    $('#EmployeeNameandCode').val(empName);
    $('#divResolutionList').removeAttr('style');
    $('#divResolutionList').attr('style', 'display:none;')
    $('#Fieldset1').removeAttr('style');
    $('#Fieldset1').attr('style', 'display:block;');
    $('#pnlData').removeAttr('style');
}
function checkvaluesvalidate(ths) {
    if (ths == "" || ths == undefined || ths == null || isNaN(ths)) {
        return 0;
    }
    else {
        return ths;
    }
}
function calculateAssessment() {
    var sumofassessments = (eval(checkvaluesvalidate($('#CurriculamAssessment').val())) + eval(checkvaluesvalidate($('#ImprovingStudentAttendenceAssessment').val())) + eval(checkvaluesvalidate($('#AcademicTeachingLearningAidAccessment').val())) + eval(checkvaluesvalidate($('#AcademicUseOfLessonPlanAssessment').val())) + eval(checkvaluesvalidate($('#AcademicInnovationandImpactAccessment').val())) + eval(checkvaluesvalidate($('#AcademicCheckingStudentNotebookAssessment').val())) + eval(checkvaluesvalidate($('#AcademicRemedialTeachingAssessment').val())) + eval(checkvaluesvalidate($('#AcademicExtraClassesAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularSportsActivityAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularHygeneEnvironmentAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularICTTeachingAssessment').val())) + eval(checkvaluesvalidate($('#IndividualResponsibilityAssessment').val())) + eval(checkvaluesvalidate($('#IndividualDisciplineAssessment').val())) + eval(checkvaluesvalidate($('#IndividualCommunicationAssessment').val())) + eval(checkvaluesvalidate($('#IndividualInterPersonalRelationAssessment').val())) + eval(checkvaluesvalidate($('#TrainingPaticipationAssessment').val())));
    $('#SumOfAssessmentTotal').val(sumofassessments);
}
$(".assessment").focusout(function () {
    var sumofassessments = (eval(checkvaluesvalidate($('#CurriculamAssessment').val())) + eval(checkvaluesvalidate($('#ImprovingStudentAttendenceAssessment').val())) + eval(checkvaluesvalidate($('#AcademicTeachingLearningAidAccessment').val())) + eval(checkvaluesvalidate($('#AcademicUseOfLessonPlanAssessment').val())) + eval(checkvaluesvalidate($('#AcademicInnovationandImpactAccessment').val())) + eval(checkvaluesvalidate($('#AcademicCheckingStudentNotebookAssessment').val())) + eval(checkvaluesvalidate($('#AcademicRemedialTeachingAssessment').val())) + eval(checkvaluesvalidate($('#AcademicExtraClassesAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularSportsActivityAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularHygeneEnvironmentAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularICTTeachingAssessment').val())) + eval(checkvaluesvalidate($('#IndividualResponsibilityAssessment').val())) + eval(checkvaluesvalidate($('#IndividualDisciplineAssessment').val())) + eval(checkvaluesvalidate($('#IndividualCommunicationAssessment').val())) + eval(checkvaluesvalidate($('#IndividualInterPersonalRelationAssessment').val())) + eval(checkvaluesvalidate($('#TrainingPaticipationAssessment').val())));
    $('#SumOfAssessmentTotal').val(sumofassessments);
});

$(".roleAcademic").focusout(function () {
    var sumofAcademic = (eval(checkvaluesvalidate($('#AcademicTeachingLearningAidAccessment').val())) + eval(checkvaluesvalidate($('#AcademicUseOfLessonPlanAssessment').val())) + eval(checkvaluesvalidate($('#AcademicInnovationandImpactAccessment').val())) + eval(checkvaluesvalidate($('#AcademicCheckingStudentNotebookAssessment').val())) + eval(checkvaluesvalidate($('#AcademicRemedialTeachingAssessment').val())) + eval(checkvaluesvalidate($('#AcademicExtraClassesAssessment').val())));
    if (sumofAcademic > 30) {
        $(".roleAcademic").each(function () {
            $(this).val('');
        });
    }
    var sumofassessments = (eval(checkvaluesvalidate($('#CurriculamAssessment').val())) + eval(checkvaluesvalidate($('#ImprovingStudentAttendenceAssessment').val())) + eval(checkvaluesvalidate($('#AcademicTeachingLearningAidAccessment').val())) + eval(checkvaluesvalidate($('#AcademicUseOfLessonPlanAssessment').val())) + eval(checkvaluesvalidate($('#AcademicInnovationandImpactAccessment').val())) + eval(checkvaluesvalidate($('#AcademicCheckingStudentNotebookAssessment').val())) + eval(checkvaluesvalidate($('#AcademicRemedialTeachingAssessment').val())) + eval(checkvaluesvalidate($('#AcademicExtraClassesAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularSportsActivityAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularHygeneEnvironmentAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularICTTeachingAssessment').val())) + eval(checkvaluesvalidate($('#IndividualResponsibilityAssessment').val())) + eval(checkvaluesvalidate($('#IndividualDisciplineAssessment').val())) + eval(checkvaluesvalidate($('#IndividualCommunicationAssessment').val())) + eval(checkvaluesvalidate($('#IndividualInterPersonalRelationAssessment').val())) + eval(checkvaluesvalidate($('#TrainingPaticipationAssessment').val())));
    $('#SumOfAssessmentTotal').val(sumofassessments);
});
$(".extraCurricular").focusout(function () {
    var sumofExtracurricular = (eval(checkvaluesvalidate($('#ExtraCurricularSportsActivityAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularHygeneEnvironmentAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularICTTeachingAssessment').val())));
    if (sumofExtracurricular > 15) {
        $(".extraCurricular").each(function () {
            $(this).val('');
        });
    }
    var sumofassessments = (eval(checkvaluesvalidate($('#CurriculamAssessment').val())) + eval(checkvaluesvalidate($('#ImprovingStudentAttendenceAssessment').val())) + eval(checkvaluesvalidate($('#AcademicTeachingLearningAidAccessment').val())) + eval(checkvaluesvalidate($('#AcademicUseOfLessonPlanAssessment').val())) + eval(checkvaluesvalidate($('#AcademicInnovationandImpactAccessment').val())) + eval(checkvaluesvalidate($('#AcademicCheckingStudentNotebookAssessment').val())) + eval(checkvaluesvalidate($('#AcademicRemedialTeachingAssessment').val())) + eval(checkvaluesvalidate($('#AcademicExtraClassesAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularSportsActivityAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularHygeneEnvironmentAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularICTTeachingAssessment').val())) + eval(checkvaluesvalidate($('#IndividualResponsibilityAssessment').val())) + eval(checkvaluesvalidate($('#IndividualDisciplineAssessment').val())) + eval(checkvaluesvalidate($('#IndividualCommunicationAssessment').val())) + eval(checkvaluesvalidate($('#IndividualInterPersonalRelationAssessment').val())) + eval(checkvaluesvalidate($('#TrainingPaticipationAssessment').val())));
    $('#SumOfAssessmentTotal').val(sumofassessments);
});
$(".individualQualities").focusout(function () {
    var sumofIndividualqualities = (eval(checkvaluesvalidate($('#IndividualResponsibilityAssessment').val())) + eval(checkvaluesvalidate($('#IndividualDisciplineAssessment').val())) + eval(checkvaluesvalidate($('#IndividualCommunicationAssessment').val())) + eval(checkvaluesvalidate($('#IndividualInterPersonalRelationAssessment').val())));
    if (sumofIndividualqualities > 30) {
        $(".individualQualities").each(function () {
            $(this).val('');
        });
    }
    var sumofassessments = (eval(checkvaluesvalidate($('#CurriculamAssessment').val())) + eval(checkvaluesvalidate($('#ImprovingStudentAttendenceAssessment').val())) + eval(checkvaluesvalidate($('#AcademicTeachingLearningAidAccessment').val())) + eval(checkvaluesvalidate($('#AcademicUseOfLessonPlanAssessment').val())) + eval(checkvaluesvalidate($('#AcademicInnovationandImpactAccessment').val())) + eval(checkvaluesvalidate($('#AcademicCheckingStudentNotebookAssessment').val())) + eval(checkvaluesvalidate($('#AcademicRemedialTeachingAssessment').val())) + eval(checkvaluesvalidate($('#AcademicExtraClassesAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularSportsActivityAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularHygeneEnvironmentAssessment').val())) + eval(checkvaluesvalidate($('#ExtraCurricularICTTeachingAssessment').val())) + eval(checkvaluesvalidate($('#IndividualResponsibilityAssessment').val())) + eval(checkvaluesvalidate($('#IndividualDisciplineAssessment').val())) + eval(checkvaluesvalidate($('#IndividualCommunicationAssessment').val())) + eval(checkvaluesvalidate($('#IndividualInterPersonalRelationAssessment').val())) + eval(checkvaluesvalidate($('#TrainingPaticipationAssessment').val())));
    $('#SumOfAssessmentTotal').val(sumofassessments);
});
function NullifyCheck(ths) {
    if (ths == null) {
        return "nil";
    }
    else {
        return ths;
    }
}

function PasstoReportingOfficer() {
    $("#frmReportingReview").validate();
    if ($("#frmReportingReview").valid() === true) {
        calculateAssessment();
        $('#exampleModalLabel1').html('');
        $('#exampleModalLabel1').hide();
        $('#modalbody').html('');
        $('#exampleModalLabel1').removeAttr('style');
        $.ajax({
            url: "/EmployeeReviewFilling/PasstoAcceptingOfficer",
            type: 'POST',
            success: function (response) {
                if (response != null) {
                    $('#modalbody').html(response.message);
                    $("#viewModel").modal("show");
                    $(".modal-footer:last").hide();
                }
                else {
                    swal.fire({ title: "Warning", text: "Incorrect Employee UniqueId", type: "warning", icon: "warning", iconColor: '#FF0000' });
                }
            },
            error: function (response) {
                swal.fire({ title: "Warning", text: "Employee cannot forward request to self", type: "warning", icon: "warning", iconColor: '#FF0000' });
            }
        });
       
    }
}
$(document).on("focusout", '[id$=PopAcceptingOfficerUniqueId]', function (e) {
    $('#AcceptingOfficerName').val('');
    $('#AcceptingOfficerSankulCode').val('');
    if ($(this).val() != "" && $(this).val() != undefined) {
        var id = $('#hdnGvId').val();
        $.ajax({
            url: "/EmployeeReviewFilling/GetReportingOfficerDetails",
            type: 'POST',
            data: { unqueId: $(this).val(), acrId:id },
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
                swal.fire({ title: "Warning", text: "Unknown Reporting Officer Unique Id", type: "warning", icon: "warning", iconColor: '#FF0000' });
            }
        });
    }
});

$(document).on('click', '[id$=saveButton]', function () {
    var isValid = ValidateAllFields('dvapproverdetails');
    if (isValid == '') {
        $("#frmAcceptingOfficerDetails").validate();
        if ($("#frmAcceptingOfficerDetails").valid() === true) {
            var formData = new FormData();
            formData = $('#frmReportingReview').serializeArray();
            formData.push({ name: "reportingOfficerDetailsVM.ReportingOfficerUniqueId", value: ($("#PopAcceptingOfficerUniqueId").val().trim()) });
            formData.push({ name: "reportingOfficerDetailsVM.ReportingOfficerName", value: ($("#AcceptingOfficerName").val().trim()) });
            formData.push({ name: "reportingOfficerDetailsVM.ReportingOfficerSankulCode", value: ($("#AcceptingOfficerSankulCode").val().trim()) });
            formData.push({ name: "EmployeeId", value: ($("#hdnEmployeeId").val().trim()) });
            formData.push({ name: "GvId", value: ($("#hdnGvId").val().trim()) });
            formData.push({ name: "EmployeeGradeName", value: ($("#EmployeeGrade option:selected").text().trim()) });
            $.ajax({
                url: "/EmployeeReviewFilling/RequsetForwardingtoAcceptingOfficer",
                type: 'POST',
                data: formData,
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
$('#btnReject').on('click', function () {
    var isValid = ValidateAllFields('modalbody1');
    if (isValid == '') {
        var id = $('#hdnGvId').val();
        var comments = $('#txtRejectRemarks').val();
        $.ajax({
            url: "/EmployeeReviewFilling/RejectedbyRequestingOfficer",
            type: 'POST',
            data: { id: id, comments: comments },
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
});
function myCustomViewReject(cellElement, cellInfo) {
    id = cellElement.row["data"]["AcrId"];
    empId = cellElement.row["data"]["EmployeeId"];
    $('#hdnGvId').val(id);
    $('#hdnEmployeeId').val(empId);
    $('#viewModel1').modal('show');
}
function ColumnChangesApplied(columns) {
    $.each(columns, function (_, element) {
        var elemheader = element.caption.replaceAll('/n/r', '<br/>');
        element.caption = elemheader;
        element.headerCellTemplate = element.caption;
    });
}
function myCustomView() { }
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
    $('#exampleModalLabel1').show();
    $("#exampleModalLabel1").html("");
    $("#dvAcrDetails").html("");
    $("#exampleModalLabel1").html("<h3 class='modal-title  fw-bold ms-3' id='exampleModalLabel'>Employee ACR Form</h3><button type='button' class='btn-close' data-bs-dismiss='modal' aria-label='Close'></button>");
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
            $('#popPostingDate').val(dateConversion(new Date(empDetail.PostingDate)));
            $('#popPromotionDate').val(dateConversion(new Date(empDetail.PromotionDate)));
            $('#popAnnualPropertyReturnDate').val(dateConversion(new Date(empDetail.AnnualPropertyReturnDate)));
            $('#popFirstPostingDesignation').val(empDetail.FirstPostingDesignation);
            $('#popPromotionDatecurrent').val(dateConversion(new Date(empDetail.PromotionDate)));
            sb.append(empdt.message);
            $("#dvAcrDetails").append(sb.toString());
            sb.clear();
            $("#viewModel").modal("show");
            ChangeSettings('dvAcrDetails');
        }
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
        worksheet.mergeCells(2, 1, 2, 5);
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