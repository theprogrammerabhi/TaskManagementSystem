// Refresh page on Alert Messg.
function AlertResponseMessg(title, messg, icon) {
    swal.fire({
        title: title,
        text: messg,
        icon: icon,
        confirmButtonColor: "#3085d6",
        confirmButtonText: "Ok",
        allowOutsideClick: false
    }).then((result) => {
        if (result.isConfirmed) {
            location.reload(true);
        }
    });
}