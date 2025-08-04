
/// index Start
$(document).ready(function () {
    // Function to generate file name prefix
    function generateFileName() {
        const year = $("#AYear").val();
        const className = $("#ClassId").val();

        if (year && className) {
            const prefix = `${className}TH-SCH-SUBWISE-COUNT-${year}`;
            $("#lbl1").show();
            $("#generatedFileName").text(prefix);
        } else {
            $("#generatedFileName").text("");
        }
    }

    // Event listeners for dropdowns
    $("#AYear, #ClassId").change(function () {
        generateFileName();
    });

    // File validation on upload
    $("#xlsFile").change(function () {
        debugger
        const file = $(this)[0].files[0];
        const generatedFileName = $("#generatedFileName").text();

        if (file) {
            const fileName = file.name;
            console.log(fileName);
            // Remove file extension from the file name
            const fileNameWithoutExtension = fileName.substring(0, fileName.lastIndexOf('.'));

            var A = fileNameWithoutExtension[0];
            if (A != "9") {
                A = fileNameWithoutExtension.substring(0, 2);
            }
            var B = fileNameWithoutExtension.slice(-7);
            var C = generatedFileName[0];
            if (C != "9") {
                C = generatedFileName.substring(0, 2);
            }
            var D = generatedFileName.slice(-7);
            if (A !== C || B !== D) {
                $("#AYear, #ClassId").prop("disabled", false);
                $("#generatedFileName").text("Invalid file name. The file name must match the generated prefix.");
                $(this).val(""); // Reset file input
                return false;
            }
            else {
                $("#AYear, #ClassId").prop("disabled", true);
            }

        }
    });
});


$(document).ready(function () {
    $("#btnsubmit").click(async function (event) {
        event.preventDefault();
        var errormsg = validateField(xlsFile) ? "" : "error";
        var errormsg = validateField(AYear) ? "" : "error";
        var errormsg = validateField(ClassId) ? "" : "error";

        if (errormsg === "") {
            try {
                await ConfirmationAlert();
            } catch (error) {
                console.error('Error in AJAX request:', error);
            }
        }
    });


});


$(function () {
    $('#FormCreate').validate({
        errorElement: 'span',
        errorPlacement: function (error, element) {
            error.addClass('invalid-feedback');
            element.closest('.form-group').append(error);
        },
        highlight: function (element, errorClass, validClass) {
            $(element).addClass('is-invalid');
        },
        unhighlight: function (element, errorClass, validClass) {
            $(element).removeClass('is-invalid');
        }
    });

    $('.select2').select2().on('change', function () {
        $(this).valid();  // Trigger validation
    });
});

async function ConfirmationAlert() {
    try {
        const result = await showSwalConfirmation('Upload File');
        if (result === true) {
            SubmitForm();
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

function SubmitForm() {
    debugger
    // Prepare form data
    var formData = new FormData();
    formData.append("file", $("#xlsFile")[0].files[0]);  // Assuming the file input has the id 'xlsFile'
    formData.append("AYear", $("#AYear").val());  // Get value from AYear dropdown
    formData.append("ClassId", $("#ClassId").val());  // Get value from ClassId dropdown
    //console.log('@Url.Action("Index", "TrnBoardCodeStudSubj_FileUpload")');
    // Send the AJAX request
    $.ajax({
        url: 'TrnBoardCodeStudSubj_FileUpload/Index/',
        type: 'POST',
        data: formData,
        processData: false,  // Required for FormData
        contentType: false,  // Required for FormData
        success: function (response) {
            debugger
            if (response.Type === 1) { // Success code
                Swal.fire("Success", response.Message, "success").then(() => {
                    location.reload();
                });
            } else if (response.Type === 2) { // Warning code (invalid data found)
                Swal.fire("Success", response.Message, "success").then(() => {
                    const link = document.createElement("a");
                    link.href = 'data:text/csv;base64,' + response.CsvBase64;
                    link.download = response.FileName;
                    link.click();
                    location.reload(); // Reload after download
                });
            } else if (response.Type === 3) { // Error code
                Swal.fire("Error", response.Message, "error").then(() => {
                    location.reload();
                });
            }

        },
        error: function (xhr, status, error) {
            Swal.fire("Error", error, "error")
        }
    });
};


/// index End

/// Report Start

/// Report End



