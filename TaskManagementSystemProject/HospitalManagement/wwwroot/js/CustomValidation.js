function NumberOnly() {
    var charCode = event.keyCode;

    if ((charCode > 47 && charCode < 58))

        return true;
    else
        return false;
}
function HindiLettersOnly() {
    var charCode = event.keyCode;

    if ((charCode > 64 && charCode < 91) || (charCode > 96 && charCode < 123) || (charCode > 2305 && charCode < 2416) ||
        (charCode > 47 && charCode < 58) || (charCode > 43 && charCode < 47) || charCode == 32)

        return true;
    else
        return false;
}

function AlphabetOnly() {
    var keyCode = event.keyCode;
    if ((keyCode < 65 || keyCode > 90) && (keyCode < 97 || keyCode > 123) && keyCode != 32)

        return false;
    return true;
}

function decimalNumber() {
    var charCode = event.keyCode;

    if ((charCode > 47 && charCode < 58 || charCode==46))

        return true;
    else
        return false;
}
$('input[type=number]').on("keydown", function (event) {
    if (event.key === '+' || event.key === '-' || event.key === 'E' || event.key === 'e') { event.preventDefault(); }
});