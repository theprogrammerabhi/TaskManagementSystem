$(document).ready(function () {
    $('#list-items').html(localStorage.getItem('listItems'));
    $('.add-items').click(function (event) {
        event.preventDefault();
        var item = $('#todo-list-item').val();
        if (item) {
            $('#list-items').append("<td><input class='checkbox' type='checkbox'/> <span class='todo-text'>" + item + "</span><a class='remove text-right'><i class='ri-file-list-3-line'></i></a><hr></td>");
            $('#todo-list-item').val("");
        }
    });
    $(document).on('change', '.checkbox', function () {
        if ($(this).attr('checked')) {
            $(this).removeAttr('checked');
        }
        else {
            $(this).attr('checked', 'checked');
        }

        $(this).parent().toggleClass('completed');

        localStorage.setItem('listItems', $('#list-items').html());
    });

    $(document).on('click', '.remove', function () {
        $(this).parent().remove();
        localStorage.setItem('listItems', $('#list-items').html());
    });

});