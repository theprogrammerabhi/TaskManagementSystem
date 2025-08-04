
function showHideCol() {
    const dropdown = document.getElementById("AuthorizedType"); // Replace with your dropdown element ID
    const col0 = document.getElementById("Col_NewRegistrationType"); // Replace with your col element ID
    const col1 = document.getElementById("Col_NewDriverAttender"); // Replace with your col element ID
    const col2 = document.getElementById("col_NewDriverAttender_Text"); // Replace with your col element ID
    const col3 = document.getElementById("col_LicenseNo"); // Replace with your col element ID
    const col4 = document.getElementById("col_LicenseExpiryDate"); // Replace with your col element ID
    const col5 = document.getElementById("col_UploadImage"); // Replace with your col element ID

    col0.style.display = "none";
    col1.style.display = "none";
    col2.style.display = "none";
    col3.style.display = "none";
    col4.style.display = "none";
    col5.style.display = "none";
    if (dropdown.value === "1") {
        col0.style.display = "block";
        col1.style.display = "block";

    }
    if (dropdown.value === "2") {
        col2.style.display = "block";
        col3.style.display = "block";
        col4.style.display = "block";
        col5.style.display = "block";

    }
}
showHideCol(); 


function BindDriverAttender() {
    debugger;
    var DriverAttender = "<option value=''>Select</option>";
    var RegistrationType = document.getElementById("RegistrationType").value;
    $.ajax({
        type: "GET",
        url: "/DriverAttenderLeave/BindDriverAttender",
        data: {
            RegistrationType: RegistrationType
        },
        success: function (response) {

            if (response != null) {
                debugger;
                $.each(response, function (i, v) {
                    DriverAttender += "<option value=" + v.DriverId + ">" + v.NameEng + "</option>";
                });
                $("#DriverAttender").html(DriverAttender);
            }
        },
        error: function (errormessage) {
            alert(errormessage.responseText);
        }
    });
}
//document.addEventListener("load", function () {
//    debugger;
//    BindDriverAttender();
//});

//window.onload = function () {
//    BindDriverAttender();
//    GetDriverAttenderRouteAndVehicle();
//} 
function BindDriverAttenderSecund() {
    debugger;
    var NewDriverAttender = "<option value=''>Select</option>";
    var NewRegistrationType = document.getElementById("NewRegistrationType").value;
    $.ajax({
        type: "GET",
        url: "/DriverAttenderLeave/BindDriverAttenderSecund",
        data: {
            NewRegistrationType: NewRegistrationType
        },
        success: function (response) {

            if (response != null) {
                debugger;
                $.each(response, function (i, v) {
                    NewDriverAttender += "<option value=" + v.DriverId + ">" + v.NameEng + "</option>";
                });
                $("#NewDriverAttender").html(NewDriverAttender);
            }
        },
        error: function (errormessage) {
            alert(errormessage.responseText);
        }
    });
}
function GetDriverAttenderRouteAndVehicle() {
    debugger;
    $('#VehicleNumber').val("");
    $('#RouteNumber').val("");
    $('#VehicleNoId').val("");
    $('#RouteId').val("");

    var DriverId = document.getElementById("DriverAttender").value;
    $.ajax({
        type: "GET",
        url: "/DriverAttenderLeave/BindVehicleAndRoute",
        data: {
            DriverId: DriverId
        }, 
        success: function (response) {

            if (response != null) {
                debugger;
                const VehicleAndRoute = response; // Get the first object if tbl1 is an array
                // Set the innerHTML of the labels (assuming jQuery is used)
                $('#VehicleNumber').val(VehicleAndRoute[0].VehicleNumber);
                $('#RouteNumber').val(VehicleAndRoute[0].RouteNumber);
                $('#VehicleNoId').val(VehicleAndRoute[0].VehicleNoId);
                $('#RouteId').val(VehicleAndRoute[0].RouteId);
                document.getElementById("VehicleNumber").disabled = true;
                document.getElementById("RouteNumber").disabled = true; 
            }
        },
        error: function (errormessage) {
            alert(errormessage.responseText);
        }
    });
}