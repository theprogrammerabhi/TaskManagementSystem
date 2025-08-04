function BindPayScale(ths) {

    var payscaleList = "<option value=''>--Select--</option>";
    $.ajax({
        type: "POST",
        url: "/DropDowns/GetPayScaleByID",
        data: { Id: ths },
        success: function (response) {
            //alert(response);
            $.each(response, function (i, v) {
                payscaleList += "<option value='" + v.PayScaleId + "'>" + '(' + v.PayScaleId + ') -' + v.PayScaleNameEng + "</option>";
            });
            $("#PayScaleId").html(payscaleList); 
        },
        failure: function () {
            //alert();
        },
        error: function () {
            //alert();
        }
    });
}
 