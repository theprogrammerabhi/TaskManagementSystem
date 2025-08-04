function BindRoomType(HostelId) {
    debugger;
    let RoomTypelist = "<option value='0'>Select</option>";
    $.ajax(
        { 
            type: "POST",
            url: "/DropDownHM/BindRoomType",
            data: { HostelId: HostelId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    RoomTypelist += "<option value=" + v.RoomTypeId + ">" + v.RoomTypeName + "</option>";
                });
                $("#RoomTypeId").html(RoomTypelist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}

function BindRoomNo(RoomTypeId) {
    debugger;
    let RoomNolist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindRoomNo",
            data: { RoomTypeId: RoomTypeId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    RoomNolist += "<option value=" + v.RoomId + ">" + v.RoomNo + "</option>";
                });
                $("#RoomId").html(RoomNolist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}

function BindBedNo(RoomId) {
    debugger;
    let Bedlist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindBedNo",
            data: { RoomId: RoomId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Bedlist += "<option value=" + v.BedId + ">" + v.BedNo + "</option>";
                });
                $("#BedId").html(Bedlist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}


function BindHostel(SchooltypeId) {
    debugger;
    let Hostellist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindHostel",
            data: { SchooltypeId: SchooltypeId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Hostellist += "<option value=" + v.HostelId + ">" + v.HostelNameEng + "</option>";
                });
                $("#HostelId").html(Hostellist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}


function BindStudent(UdiceCode) {
    debugger;
    let Bedlist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindStudent",
            data: { UdiceCode: UdiceCode },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Studentlist += "<option value=" + v.StudentId + ">" + v.StudentNameEng + "</option>";
                });
                $("#StudentId").html(Studentlist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindRoomTypeforallocation(HostelId) {
    debugger;
    let RoomTypelist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindRoomTypeforallocation",
            data: { HostelId: HostelId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    RoomTypelist += "<option value=" + v.RoomTypeId + ">" + v.RoomTypeName + "</option>";
                });
                $("#RoomTypeId").html(RoomTypelist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}

function BindRoomNoforallocation(RoomTypeId) {
    debugger;
    let RoomNolist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindRoomNoforallocation",
            data: { RoomTypeId: RoomTypeId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    RoomNolist += "<option value=" + v.RoomId + ">" + v.RoomNo + "</option>";
                });
                $("#RoomId").html(RoomNolist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindStudentHostelWise(HostelId) {
    debugger;
    let Studentlist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindStudentHostelWise",
            data: { HostelId: HostelId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Studentlist += "<option value=" + v.StudentId + ">" + v.StudentName +"</option>";
                });
                if (Studentlist!=null)
                    $("#StudentId").html(Studentlist);
                else
                    alert("Error:-" + "Record Not Found");
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindDocumentType() {
    debugger;
    let DocumentTypelist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindDocumentType",
            data: { HostelId: HostelId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    RoomTypelist += "<option value=" + v.DocumentTypeId + ">" + v.DocumentTypeName + "</option>";
                });
                $("#DocumentTypeId").html(DocumentTypelist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}

function BindFacilities() {
    debugger;
    let Facilitylist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindFacilities",
            data: {},
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Facilitylist += "<option value=" + v.FacilityId + ">" + v.FacilityName + "</option>";
                });
                $("#FacilityId").html(Facilitylist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}
function BindSchoolBySankulCode(ShankulCode) {
    var OfficeList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDownHM/BindSchoolBySankulCode",
        dataType: "json",
        data: { ShankulCode: ShankulCode },
        success: function (response) {

            if (response != null) {
                $.each(response, function (i, v) {
                    OfficeList += "<option value='" + v.StrId + "'>" + v.Name + "</option>";
                });
            }
            $("#SchoolId").html(OfficeList);
        },
        failure: function () {
            console.error("Failed to bind .");
        },
        error: function () {
            console.error("Error while binding .");
        }
    });

}

function BindShankulByBlock(BlockId) {
    var OfficeList = "<option value=''>Select</option>";
    $.ajax({
        type: "POST",
        url: "/DropDownHM/BindShankulByBlock",
        dataType: "json",
        data: { BlockId: BlockId },
        success: function (response) {

            if (response != null) {
                $.each(response, function (i, v) {
                    OfficeList += "<option value='" + v.StrId + "'>" + v.Name + "</option>";
                });
            }
            $("#ShankulId").html(OfficeList);
        },
        failure: function () {
            console.error("Failed to bind .");
        },
        error: function () {
            console.error("Error while binding .");
        }
    });



}


function BindBlockDistrictWise(DistrictId) {
    debugger;
    let Blocklist = "<option value='0'>Select</option>";
    $.ajax(
        {
            type: "POST",
            url: "/DropDownHM/BindBlockDistrictWise",
            data: { DistrictId: DistrictId },
            success: function (response) {
                ;
                $.each(response, function (i, v) {
                    Blocklist += "<option value=" + v.BlockId + ">" + v.BlockNameEng + "</option>";
                });
                $("#BlockId").html(Blocklist);
            },
            failure: function () {
                alert("Error Failed");
            },
            error: function () {
                alert("Error:-" + Error);

            }
        });
}


