$(function () {
    debugger;
    $("select").each(function () {
        //debugger;
        //if ($(this).find("option").length <= 1) {
        //    $(this).attr("style", "pointer-events:none");
        //}
    });

    $("select").change(function () {
        debugger;
        var value = 0;
        if ($(this).val() != "") {
            value = $(this).val();
        }

        var id = $(this).attr("id");
        $.ajax({
            type: "POST",
            url: "/Sankul/AjaxMethod",
            data: { value: value, type: id },
            success: function (response) {
                debugger;
                switch (id) {
                    case "ddlState":
                        DisableDropDown("#ddlBlock");
                        DisableDropDown("#ddlDistrict");
                        PopulateDropDown("#ddlDivision", response);
                        break;
                    case "ddlDivision":
                        DisableDropDown("#ddlBlock");
                        PopulateDropDown("#ddlDistrict", response);
                        break;
                    case "ddlDistrict":
                        DisableDropDown("#ddlBlock");
                        PopulateDropDown("#ddlBlock", response);
                        break;
                    case "ddlBlock":
                        DisableDropDown("#ddlSchool");
                        PopulateDropDown("#ddlSchool", response);
                        PopulateDropDown("#ddlSankul", response);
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
});

function DisableDropDown(dropDownId) {
    $(dropDownId).attr("style", "pointer-events:none");
    $(dropDownId).empty().append('<option selected="selected" value="">select</option>');
}

function PopulateDropDown(dropDownId, list) {
    debugger
    if (list != null && list.length > 0) {
        $(dropDownId).removeAttr("style");
        $(dropDownId).empty();
        $(dropDownId).empty().append('<option selected="selected" value="">select</option>');
        $.each(list, function () {
            $(dropDownId).append($("<option></option>").val(this['Value']).html(this['Text']));
        });
    }
}