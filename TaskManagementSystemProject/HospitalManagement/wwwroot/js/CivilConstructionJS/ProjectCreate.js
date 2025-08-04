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
        $(event).valid();  // Trigger validation
    });
});

function ConfirmationAlert() {
    showSwalConfirmation('Save')
        .then((result) => {
            if (result === true) {
                $("#FormCreate").submit();
            }
        })
        .catch((error) => {
            console.error("Error:", error);
        });
}

function bindInformation(data) {
    let htmlContent = '';
    if (data[0].OISTypeId == "3") {
        htmlContent = `<div class="row">
                                                                                                            <div class="col-lms-3">
                                                                                                                <div class="form-group">
                                                                                                                    <label class="font-weight-bold">
                                                                                                                        Block Name / <br />
                                                                                                                        विकासखण्ड का नाम
                                                                                                                    </label>
                                                                                                                            <input id="lblBlockName" type="text" class="form-control" value="${data[0].BlockNameEng}" disabled />
                                                                                                                </div>
                                                                                                            </div>
                                                                                                            <div class="col-lms-3">
                                                                                                                <div class="form-group">
                                                                                                                    <label class="font-weight-bold">
                                                                                                                        Sankul Name - (Code) / <br />
                                                                                                                        संकुल का नाम - (कोड)
                                                                                                                    </label>
                                                                                                                            <input id="lblSankulCode" type="text" class="form-control" value="${data[0].NameWithCode}" disabled />
                                                                                                                </div>
                                                                                                            </div>
                                                                                                            <div class="col-lms-3">
                                                                                                                <div class="form-group">
                                                                                                                    <label class="font-weight-bold">
                                                                                                                        School Name - (Code) / <br />
                                                                                                                        स्कूल का नाम - (कोड)
                                                                                                                    </label>
                                                                                                                            <input id="lblSchoolCode" type="text" class="form-control" value="${data[0].SchoolNameWithCode}" disabled />
                                                                                                                </div>
                                                                                                            </div>
                                                                                                            <div class="col-lms-3">
                                                                                                                <div class="form-group">
                                                                                                                    <label class="font-weight-bold">
                                                                                                                            InchargeName Name / <br />
                                                                                                                        प्राचार्य का नाम
                                                                                                                    </label>
                                                                                                                            <input id="lblPrincipalName" type="text" class="form-control" value="${data[0].InchargeName}" disabled />
                                                                                                                </div>
                                                                                                            </div>
                                                                                                            <div class="col-lms-3">
                                                                                                                <div class="form-group">
                                                                                                                    <label class="font-weight-bold">
                                                                                                                            InchargeName Mob.No / <br />
                                                                                                                        प्राचार्य मोबाइल नं
                                                                                                                    </label>
                                                                                                                            <input id="lblPrincipalMobileNo" type="text" class="form-control" value="${data[0].InchargeMobileNo}" disabled />
                                                                                                                </div>
                                                                                                            </div>`;
    } else {
        htmlContent = `<div class="row">
                                                                                                            <div class="col-lms-3">
                                                                                                                <div class="form-group">
                                                                                                                    <label class="font-weight-bold">
                                                                                                                        Office Name - (Code) / <br />
                                                                                                                        कार्यालय का नाम - (कोड)
                                                                                                                    </label>
                                                                                                                            <input id="lblOfficeName" type="text" class="form-control" value="${data[0].NameWithCode}" disabled />
                                                                                                                </div>
                                                                                                            </div>
                                                                                                            <div class="col-lms-3">
                                                                                                                <div class="form-group">
                                                                                                                    <label class="font-weight-bold">
                                                                                                                        Incharge Name / <br />
                                                                                                                        प्रभारी का नाम
                                                                                                                    </label>
                                                                                                                        <input id="lblInchargeName" type="text" class="form-control" value="${data[0].InchargeName}" disabled />
                                                                                                                </div>
                                                                                                            </div>
                                                                                                            <div class="col-lms-3">
                                                                                                                <div class="form-group">
                                                                                                                    <label class="font-weight-bold">
                                                                                                                        Incharge Mob.No / <br />
                                                                                                                        प्रभारी मोबाइल नं
                                                                                                                    </label>
                                                                                                                        <input id="lblInchargeMobileNo" type="text" class="form-control" value="${data[0].InchargeMobileNo}" disabled />
                                                                                                                </div>
                                                                                                            </div>`;
    }

    // Common Address Field
    htmlContent += `
                                                                                                        <div class="col-lms-3">
                                                                                                            <div class="form-group">
                                                                                                                <label class="font-weight-bold">
                                                                                                                    Address / <br />
                                                                                                                    पता
                                                                                                                </label>
                                                                                                                        <textarea id="lblAddress" type="text" class="form-control" disabled rows="1">${data[0].AddressLine1}</textarea>
                                                                                                            </div>
                                                                                                        </div></div>`;

    // Set the generated HTML content to the target div
    $('#divSearchResult').html(htmlContent);
}

function fetchEmpDetails(ths) {
    $.ajax({
        type: "POST",
        url: "/ProjectCreate/FetchEmpDetails",
        data: { EmpUniqueId: ths },
        success: function (response) {
            if (response != null && response.length > 0) {
                document.getElementById("txtEmpName").value = response[0].EmpName;
                document.getElementById("txtEmpDesignation").value = response[0].DesignationName;
                document.getElementById("txtEmpOfficeLocation").value = response[0].OfficeLocation;
            }
            else {
                const alertText = GetDefaultText();
                showSwal(alertText.alertType, alertText.warningCodeIcon, alertText.warningCodeBtnTxt, alertText.warningCodeHeaderMsg, alertText.notFoundMsg);
                document.getElementById("txtEmpName").value = "";
                document.getElementById("txtEmpDesignation").value = "";
                document.getElementById("txtEmpOfficeLocation").value = "";
            }
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

function fetchVendorDetails(ths) {
    $.ajax({
        type: "POST",
        url: "/ProjectCreate/FetchVendorDetails",
        data: { vendorId: ths },
        success: function (response) {
            if (response != null && response.length > 0) {
                document.getElementById("txtVendorAddress").value = response[0].FirmAddress;
                document.getElementById("txtVendorGSTIN").value = response[0].GSTIN;
            }
            else {
                const alertText = GetDefaultText();
                showSwal(alertText.alertType, alertText.warningCodeIcon, alertText.warningCodeBtnTxt, alertText.warningCodeHeaderMsg, alertText.notFoundMsg);
                document.getElementById("txtVendorAddress").value = "";
                document.getElementById("txtVendorGSTIN").value = "";
            }
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}

// Reusable function to add row to any table
function addRowToTable(tableId, rowData, sectionId) {
    var tableBody = document.getElementById(tableId);
    var rowCount = tableBody.rows.length + 1; // For serial number
    var row = tableBody.insertRow();

    // Add serial number
    var serialCell = row.insertCell(0);
    serialCell.className = "text-center";
    serialCell.innerHTML = rowCount;

    // Add dynamic content for each column
    rowData.forEach(function (data) {
        var cell = row.insertCell();
        if (data.hidden) {
            cell.innerHTML = data.text + '<input type="hidden" name="' + data.hidden.name + '" value="' + data.hidden.value + '">';
        } else {
            cell.innerHTML = data.text;
            if (data.view) {
                cell.className = "text-center";
            }
        }
    });
    
    // Add delete button
    var deleteCell = row.insertCell();
    deleteCell.className = "text-center";
    deleteCell.innerHTML = "<button class='btn btn-danger' onclick='deleteRow(this, \"" + tableId + "\", \"" + sectionId + "\")'><i class='ri-delete-bin-line'></i></button>";
}

// Function to delete row and update serial numbers
function deleteRow(button, tableBodyId, sectionId) {
    var row = button.parentNode.parentNode;
    row.parentNode.removeChild(row);

    // Update serial numbers
    updateSerialNumbers(tableBodyId);

    // Update the footer totals after deletion
    updateFooterTotals();

    // Check if section should be hidden after deletion
    toggleDetailsSection(tableBodyId, sectionId);
}

// Function to update serial numbers after deleting
function updateSerialNumbers(tableId) {
    var tableBody = document.getElementById(tableId);
    for (var i = 0; i < tableBody.rows.length; i++) {
        tableBody.rows[i].cells[0].innerHTML = i + 1;
    }
}

function toggleDetailsSection(tableBodyId, detailsSectionId) {
    var tableBody = document.getElementById(tableBodyId);
    var rowCount = 0;
    if (tableBody) {
        var rows = tableBody.getElementsByTagName('tr');
        rowCount = rows ? rows.length : 0; // Set rowCount to length or 0 if rows is null
    } else {
        console.error("Table body not found: " + tableBodyId);
    }

    if (rowCount > 0) {
        document.getElementById(detailsSectionId).style.display = 'block';
    } else {
        document.getElementById(detailsSectionId).style.display = 'none';
    }
}

