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
            url: "/Village/AjaxMethod",
            data: { value: value, type: id },
            success: function (response) {
                debugger
                switch (id) {
                    case "ddlState":
                        DisableDropDown("#ddlBlock");
                        DisableDropDown("#ddlDistrict");
                        DisableDropDown("#ddlJanPadPanchayat");
                        DisableDropDown("#ddlGramPanchayat");
                        PopulateDropDown("#ddlDivision", response);
                        break;
                    case "ddlDivision":
                        DisableDropDown("#ddlBlock");
                        DisableDropDown("#ddlJanPadPanchayat");
                        DisableDropDown("#ddlGramPanchayat");
                        PopulateDropDown("#ddlDistrict", response);
                        break;
                    case "ddlDistrict":
                        DisableDropDown("#ddlJanPadPanchayat");
                        DisableDropDown("#ddlGramPanchayat");
                        PopulateDropDown("#ddlBlock", response);
                        break;
                    case "ddlBlock":
                        //  DisableDropDown("#ddlGramPanchayat");
                        PopulateDropDown("#ddlJanPadPanchayat", response.data1);
                        PopulateDropDown("#ddlGramPanchayat", response.data2);
                        PopulateDropDown("#ddlVillage", response.data3);
                        break;
                    //case "ddlJanPadPanchayat":
                    //    PopulateDropDown("#ddlGramPanchayat", response);
                    //    break;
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
    $(dropDownId).empty().append('<option selected="selected" Value="">Please select</option>');
}

function PopulateDropDown(dropDownId, list) {
    debugger
    if (list != null && list.length > 0) {
        $(dropDownId).removeAttr("style");
        $(dropDownId).empty();
        $(dropDownId).empty().append('<option selected="selected" Value="">Please select</option>');
        $.each(list, function () {
            $(dropDownId).append($("<option></option>").val(this['Value']).html(this['Text']));
        });
    }

}
function PopulateDropDown1(dropDownId1, list1) {
    debugger
    if (list1 != null && list1.length > 0) {
        $(dropDownId1).removeAttr("style");
        $(dropDownId1).empty();
        $(dropDownId1).empty().append('<option selected="selected" Value="">Please select</option>');
        $.each(list1, function () {
            $(dropDownId1).append($("<option></option>").val(this['Value']).html(this['Text']));
        });
    }
}