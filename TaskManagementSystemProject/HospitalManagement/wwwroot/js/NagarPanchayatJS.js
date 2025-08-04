$(function () {
    $("select").each(function () {
        if ($(this).find("option").length <= 1) {
            $(this).attr("style", "pointer-events:none");
        }
    });

    $("select").change(function () {
        var value = 0;
        if ($(this).val() != "") {
            value = $(this).val();
        }

        var id = $(this).attr("id");
        $.ajax({
            type: "POST",
            url: "/NagarPanchayat/AjaxMethod",
            data: { value: value, type: id },
            success: function (response) {
                //debugger
                switch (id) {
                    case "ddlState":
                        DisableDropDown("#ddlBlock");
                        DisableDropDown("#ddlDistrict");
                        PopulateDropDown("#ddlDivision", response);
                        ViewBag.StateId = value;
                        break;
                    case "ddlDivision":
                        DisableDropDown("#ddlBlock");
                        PopulateDropDown("#ddlDistrict", response);
                        break;
                    case "ddlDistrict":
                        // DisableDropDown("#ddlCities");
                        PopulateDropDown("#ddlBlock", response);
                        break;
                }
            },
            failure: function (response) {
                alert(response.responseText);
            },
            error: function (response) {
                alert(response.responseText);
            }
        });
    });

    //if ($("#ddlCountries").val() != "" && $("#ddlStates").val() != "" && $("#ddlCities").val() != "") {
    //    var message = "Country: " + $("#ddlCountries option:selected").text();
    //    message += "\nState: " + $("#ddlStates option:selected").text();
    //    message += "\nCity: " + $("#ddlCities option:selected").text();
    //    alert(message);
    //}
});

function DisableDropDown(dropDownId) {
    $(dropDownId).attr("style", "pointer-events:none");
    $(dropDownId).empty().append('<option selected="selected" value="">Please select</option>');
}

function PopulateDropDown(dropDownId, list) {
   // debugger
    if (list != null && list.length > 0) {
        $(dropDownId).removeAttr("style");
        $(dropDownId).empty();
        $(dropDownId).empty().append('<option selected="selected" value="">Please select</option>');
        $.each(list, function () {
            $(dropDownId).append($("<option></option>").val(this['Value']).html(this['Text']));
        });
    }
}