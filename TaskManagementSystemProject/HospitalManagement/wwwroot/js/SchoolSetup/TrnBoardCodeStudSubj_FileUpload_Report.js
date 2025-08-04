

var Glb_AYear = '0';
var Glb_ClassID = 0;
var Glb_RecordKey = 0;
var OpenModelId;  // 0 for OTP And 1 For Delete

function Clk_ExportInExcel(cellElement, cellInfo) {



    var AYear = cellElement.row["data"]["AcadmicYear"];
    var ClassID = cellElement.row["data"]["ClassID"];
    // Construct the URL with dynamic parameters
    if (!AYear || !ClassID) {

        Swal.fire("Warning", "Academic Year or Class ID is missing.", "warning")
        return;
    }
    // AJAX request for export
    $.ajax({
        url: '/TrnBoardCodeStudSubj_FileUpload/Clk_ExportInExcel/',
        type: 'GET', // Use 'POST' for secure data transfer
        data: { AYear: AYear, ClassID: ClassID },
        success: function (response) {
            if (response.Type === 1) { // Success code
                Swal.fire("Success", response.Message, "success").then(() => {
                    const link = document.createElement("a");
                    link.href = 'data:text/csv;base64,' + response.CsvBase64;
                    link.download = response.FileName;
                    link.click();
                    location.reload();

                });
            } else if (response.Type === 2) { // Warning code (invalid data found)
                Swal.fire("Warning", response.Message, "warning").then(() => {
                    location.reload();
                });
            } else if (response.Type === 3) { // Error code
                Swal.fire("Error", response.Message, "error").then(() => {
                    location.reload();
                });
            }
        },
        error: function (error) {
            Swal.fire("Error", error, "error")
        }
    });

}



function Clk_Lock(cellElement, cellInfo) {
    OpenModelId = null;
    if (cellElement.row["data"]["IsLock"] == true) {
        Swal.fire("Warning", "Data Already Lock", "warning")
        return;
    }
    Glb_AYear = cellElement.row["data"]["AcadmicYear"];
    Glb_ClassID = cellElement.row["data"]["ClassID"];
    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to proceed with this action?",
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes, proceed!',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            $.ajax({
                url: '/MstCommonOtpController/GenerateAndSendOtp',
                type: 'POST',
                success: function (response) {
                    debugger
                    if (response.Type === 1) {

                        $('#exampleModal').modal('show');
                    } else if (response.Type === 2) {

                        Swal.fire("Error", "OTP generated, but failed to send the email.", "error");
                    } else {

                        Swal.fire("Error", response.Message || "OTP generation failed. Please try again.", "error");
                    }
                },
                error: function (xhr, status, error) {
                    callback(true); // Pass false to callback
                    Swal.fire("Error", "Failed to generate OTP. Please try again.", "error");
                }
            });
        } else {
            $('#exampleModal').modal('hide');
            Swal.fire("Cancelled", "Action was cancelled", "info");
        }
    });
}

function VerifyEmailOtp() {
    debugger
    const EmailOtp = $("#EmailOtp").val();

    $.ajax({
        url: '/MstCommonOtpController/VerifyEmailOtp',
        type: 'POST',
        data: { Otp: EmailOtp },
        success: function (response) {
            debugger
            if (response.Type === 1) {
                if (OpenModelId == 1) {
                    $('#exampleModal').modal('hide');
                    $("#deleteModel").modal("show");
                }
                else {
                    LockData();
                }



            } else if (response.Type === 2) {

                Swal.fire("Warning", response.Message, "warning");

            } else {

                Swal.fire("Warning", response.Message, "warning");
            }
        },
        error: function (xhr, status, error) {

            Swal.fire("Error", "Failed to generate OTP. Please try again.", "error");
        }
    });

}





function LockData() {
    $('#exampleModal').modal('hide');
    debugger
    var AYear = Glb_AYear;
    var ClassID = Glb_ClassID;

    if (!Glb_AYear || !Glb_ClassID) {
        Swal.fire("Warning", "Academic Year or Class ID is missing.", "warning");
        return;
    }

    $.ajax({
        url: '/TrnBoardCodeStudSubj_FileUpload/Clk_Lock/',
        type: 'GET',
        data: { AYear: AYear, ClassID: ClassID },
        success: function (response) {

            if (response.Type === 1) { // Success code

                Swal.fire("Success", response.Message, "success").then(() => {
                    location.reload();
                });

            } else if (response.Type === 2) { // Warning code (invalid data found)
                Swal.fire("Warning", response.Message, "warning")
                    .then(() => {
                        location.reload();
                    });
            } else if (response.Type === 3) { // Error code
                Swal.fire("Error", response.Message, "error");

            }
        },
        error: function (error) {
            Swal.fire("Error", error, "error");
        }
    });

}



function Clk_RollBack(cellElement, cellInfo) {


    OpenModelId = null;

    var AYear = cellElement.row["data"]["AcadmicYear"];
    var ClassID = cellElement.row["data"]["ClassID"];
    var RecordKey = cellElement.row["data"]["RecordKey"];
    Glb_AYear = AYear;
    Glb_ClassID = ClassID;
    Glb_RecordKey = RecordKey;
    // $("#deleteModel").modal("show");

    Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to proceed with this action , You Will Lost Data For Class " + ClassID + " And Academic Year  " + AYear + "?",
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes, proceed!',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {

            $.ajax({
                url: '/MstCommonOtpController/GenerateAndSendOtp',
                type: 'POST',
                success: function (response) {
                    console.log(response.type);
                    debugger
                    if (response.Type === 1) {
                        OpenModelId = 1;
                        $('#exampleModal').modal('show');
                    } else if (response.Type === 2) {

                        Swal.fire("Error", "OTP generated, but failed to send the email.", "error");
                    } else {

                        Swal.fire("Error", response.Message || "OTP generation failed. Please try again.", "error");
                    }
                },
                error: function (xhr, status, error) {
                    callback(true); // Pass false to callback
                    Swal.fire("Error", "Failed to generate OTP. Please try again.", "error");
                }
            });
        } else {
            Swal.fire("Cancelled", "Action was cancelled", "info");
        }


        if (cellElement.row["data"]["IsLock"] == false) {
            Swal.fire("Warning", "Unable To Process , Data is Not Lock", "warning")
            return;
        }

        if (!AYear || !ClassID || !RecordKey) {

            Swal.fire("Warning", "Academic Year or Class ID is missing.", "warning")
            return;
        }
        // AJAX request for export

        // Redirect to the constructed URL
        //window.location.href = url;
    })
}

function DataRollback() {
    debugger

    $.ajax({
        url: '/TrnBoardCodeStudSubj_FileUpload/Clk_RollBack/',
        type: 'GET',
        data: { AYear: Glb_AYear, ClassID: Glb_ClassID, RecordKey: Glb_RecordKey },
        success: function (response) {
            debugger
            console.log(response.Type);

            if (response.Type === 1) { // Success code
                DeleteRemark(Glb_RecordKey);
                Swal.fire("Success", response.Message, "success").then(() => {
                    location.reload();
                });
            } else if (response.Type === 2) { // Warning code (invalid data found)
               // DeleteRemark(Glb_RecordKey);
                Swal.fire("Warning", response.Message, "warning")
                    .then(() => {
                        location.reload();

                    });
            } else if (response.Type === 3) { // Error code
                //DeleteRemark(Glb_RecordKey);
                Swal.fire("Error", response.Message, "error")

            }
        },
        error: function (error) {
            Swal.fire("Error", error, "error");
        }
    });

}



function DeleteRemark(Glb_RecordKey) {

    var Remark = $("#txt_deleteRemark").val();

    if (!Remark || !Glb_RecordKey) {
        Swal.fire("Warning", "Data Removed Successfully , Issue with Remark Not Saved .", "warning");
        return;
    }

    $.ajax({
        url: '/TrnBoardCodeStudSubj_FileUpload/SaveDeleteRemark/',
        type: 'POST',
        data: { deleteRemark: Remark, recordKey: Glb_RecordKey },
        success: function (response) {
            if (response.Type === 1) { // Success code
                console.log("Remark Saved. ");
            } else { // Error code
                Swal.fire("Warning", "Data Removed Successfully , Issue with Remark Not Saved .", "warning");
            }
        },
        error: function (error) {
            Swal.fire("Error", error, "error");
        }
    });


}



function RefreshGrid(GridId, GridData) {
    let element = document.getElementById(GridId);
    let instance = DevExpress.ui.dxDataGrid.getInstance(element);
    instance.beginUpdate();
    instance.option("dataSource", GridData); // update the data source
    instance.endUpdate();
}


function dataGrid_rowIndex_cellTemplate(element, info) {
    var pageIndex = info.component.pageIndex();
    var pageSize = info.component.pageSize();
    var rowIndex = info.rowIndex + 1 + (pageIndex * pageSize);
    element.html(rowIndex);
}

$(document).ready(function () {


    // Move the pager to the top of the grid
    var pager = $('#Category .dx-pager');
    pager.detach().prependTo('#Category');
});

function exportSubjectWiseStudentCount(e) {
    debugger;
    kk = 0;
    if (e["format"] == "pdf") {
        exportToPDF(e);
        k = 0;
    }
    if (e["format"] == "excel") {
        exportToExcel(e);
        kk = 0;
    }
}

$("#btnSearch").click(function (event) {


    event.preventDefault();
    RefreshGrid("Category", null);
    document.getElementById('Datagrid').style.display = 'none';

    event.preventDefault();
    var errormsg = "";
    errormsg += validateField(AYear) ? "" : "error";

    if (errormsg === "") {

        $.ajax({
            type: 'POST',
            url: "/TrnBoardCodeStudSubj_FileUpload/GetDataAYearWise",
            data: {
                AYear: $('#AYear').val(),
            },
            datatype: 'json',
            success: function (data) {
                if (data != null) {

                    if (data.msg != 'Record not found.') {
                        console.log(data);
                        document.getElementById('Datagrid').style.display = 'block';
                        RefreshGrid("Category", data.msg);

                    }
                    else {
                        document.getElementById('Datagrid').style.display = 'none';
                        Swal.fire("Warning", "No Record Was Found ", "warning")
                    }



                }
                else {
                    document.getElementById('Datagrid').style.display = 'none';
                    Swal.fire("Warning", "No Record Was Found ", "warning")
                }
            },
            failure: function () {
                Swal.fire("Error", response.Message, "error")
            },
            error: function (error) {
                Swal.fire("Error", response.Message, "error")
            }
        });

    }

});

