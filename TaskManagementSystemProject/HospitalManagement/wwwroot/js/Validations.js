// Hindi Text Allow only
function hindiLettersOnly() {
    let inputText = '';
    if (window.event.type === 'paste') {
        inputText = (window.event.clipboardData || window.clipboardData).getData('text');
    }
    else {
        let charCode = window.event.which || window.event.keyCode;  // Support for different browsers
        inputText = String.fromCharCode(charCode);    // Convert the keyCode to a string
    }  
    let allowed = 'अआइईउऊऋएऐऑओऔकखगघचछजझञटठडढणतथदधनपफबभमयरलवशषसह़़करहसनमतपलयबदवजएगचथअऔउशडखभआटछधफइषघईझठणओढऊऐऑञऋँंः़ािीुूृॅेैॉोौ्ाेाेींि्ोैुू़ँौॉृःॅ - ';


    for (let i = 0; i < inputText.length; i++) {
        let char = inputText[i];
        if (allowed.indexOf(char) === -1) {
            return false; 
        }
    }
    return true;
   // var key = window.event.keyCode;
   // return allowed.indexOf(String.fromCharCode(key)) != -1;
}
// Character Allow only
function lettersOnly() {
    let inputText = '';
    if (event.type === 'paste') {
        inputText = (event.clipboardData || window.clipboardData).getData('text');
    }
    else {
        let charCode = event.which || event.keyCode;  // Support for different browsers
        inputText = String.fromCharCode(charCode);    // Convert the keyCode to a string
    }  
    for (let i = 0; i < inputText.length; i++) {
        let charCode = inputText.charCodeAt(i);
        //var charCode = event.keyCode;
        if (!(charCode == 45 || (charCode > 64 && charCode < 91) || (charCode > 96 && charCode < 123) || charCode == 8 || charCode == 32)) {
            return false;
        }
    }
    return true;   
        
}

//add by akash
function validateMinMaxAmt(mintxtId, maxtxtId) {
    let minAmt = mintxtId.value;
    let maxAmt = maxtxtId.value;
    if (isNaN(parseFloat(minAmt))) {
        minAmt = '0';
    }
    if (maxAmt != "") {
        if (isNaN(parseFloat(maxAmt))) {
            maxAmt = '0';
        }
        // Validate if minAmount is less than maxAmount
        if (parseFloat(minAmt) >= parseFloat(maxAmt)) {
            mintxtId.value = '0';
        }
    }

}

function SetMinMaxValue(MinValue, MaxValue, txtId) {
    let Amt = txtId.value;
    if (isNaN(parseFloat(MinValue))) {
        MinValue = '0';
    }
    if (isNaN(parseFloat(MaxValue))) {
        MaxValue = '0';
    }
    if (isNaN(parseFloat(Amt))) {
        Amt = '0';
    }
    if (parseFloat(MinValue) != 0 && parseFloat(MinValue) > parseFloat(Amt)) {
        txtId.value = MinValue;
        Swal.fire({
            title: 'Warning!',
            text: "Please Enter Minimum Value :- " + MinValue,
            confirmButtonColor: "#00c292",
            icon: 'warning',
            timer: 4000,// Auto close in 4 sec.
            confirmButtonText: 'Ok',
        });
    }
    else if (parseFloat(MaxValue) != 0 && parseFloat(MaxValue) < parseFloat(Amt)) {
        txtId.value = MaxValue;
        Swal.fire({
            title: 'Warning!',
            text: "Please Enter Maximum Value :- " + MaxValue,
            confirmButtonColor: "#00c292",
            icon: 'warning',
            timer: 4000,// Auto close in 4 sec.
            confirmButtonText: 'Ok',
        });
    }
}


function setDefaultZero(element) {
    var input = element.value;
    // Check if the input value is not a valid number
    if (isNaN(parseFloat(input))) {
        element.value = "0"; // Set default value to zero
    }
}
function numbersAndLettersOnlyWithSpace(event) {
    let inputText = '';
    if (event.type === 'paste') {
        inputText = (event.clipboardData || window.clipboardData).getData('text');
    }
    else{
        let charCode = event.which || event.keyCode;  // Support for different browsers
        inputText = String.fromCharCode(charCode);    // Convert the keyCode to a string
    }   
    for (let i = 0; i < inputText.length; i++) {
        let charCode = inputText.charCodeAt(i);
        if (!((charCode >= 48 && charCode <= 57) ||  // numbers
            (charCode >= 65 && charCode <= 90) ||  // uppercase letters
            (charCode >= 97 && charCode <= 122) || // lowercase letters
            charCode == 8 || charCode == 32)) {     // backspace and space

            return false;
        }
    }
    return true;
}
function numbersAndLettersOnlyWithOutSpace(event) {
    let inputText = '';
    if (event.type === 'paste') {
        inputText = (event.clipboardData || window.clipboardData).getData('text');
    }
    else {
        let charCode = event.which || event.keyCode;  // Support for different browsers
        inputText = String.fromCharCode(charCode);    // Convert the keyCode to a string
    }  
    for (let i = 0; i < inputText.length; i++) {
        let charCode = inputText.charCodeAt(i);
        if (!((charCode >= 48 && charCode <= 57) ||  // numbers
            (charCode >= 65 && charCode <= 90) ||  // uppercase letters
            (charCode >= 97 && charCode <= 122))) { // lowercase letters
            return false;
        }
    }
    return true;
}
function isNumber(event) {
    let inputText = '';
    if (event.type === 'paste') {
        inputText = (event.clipboardData || window.clipboardData).getData('text');
    }
    else {
        let charCode = event.which || event.keyCode;  // Support for different browsers
        inputText = String.fromCharCode(charCode);    // Convert the keyCode to a string
    }  
    for (let i = 0; i < inputText.length; i++) {
        let charCode = inputText.charCodeAt(i);
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            return false;
        }
    }
    return true;
}

function isNumberInt(event) {
    let inputText = '';
    if (event.type === 'paste') {
        inputText = (event.clipboardData || window.clipboardData).getData('text');
    }
    else {
        let charCode = event.which || event.keyCode;  // Support for different browsers
        inputText = String.fromCharCode(charCode);    // Convert the keyCode to a string
    }
    for (let i = 0; i < inputText.length; i++) {
        let charCode = inputText.charCodeAt(i);
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            return false;
        }
    }
    return true;
}

//function lettersOnly(evt) {
//    var charCode = (evt.which) ? evt.which : evt.keyCode;
//    if ((charCode > 64 && charCode < 91) || (charCode > 96 && charCode < 123) || charCode == 8 || charCode == 32)
//        return true;
//    else
//        return false;
//}

function CapitalLettersOnly() {
    var charCode = event.keyCode;
    if (charCode >= 65 && charCode <= 90 || charCode == 8 || charCode == 32)
        return true;
    else
        return false;
}

var validateDecimalPlace = function (e, indexNo) {
    var t = e.value;
    e.value = (t.indexOf(".") >= 0) ? (t.substr(0, t.indexOf(".")) + t.substr(t.indexOf("."), parseInt(indexNo) + 1)) : t;
}

function exceptNumber(evt) { // Hindi, English, and Special characters are allowed in this function.
    var charCode = (evt.which) ? evt.which : evt.keyCode;
    if (((charCode > 64 && charCode < 91) || (charCode > 96 && charCode < 123) || charCode == 8 || charCode == 32) || (charCode > 32 && (charCode < 48 || charCode > 57) || (charCode > 64 && charCode < 91) || charCode == 8 || charCode == 32))
        return true;
    else
        return false;
}
function numbersWithDecimal(evt, indexNo) {
    var charCode = (evt.which) ? evt.which : evt.keyCode;
    var inputValue = evt.target.value;
    if ((charCode >= 48 && charCode <= 57) || charCode === 46) {
        var dotSplit = inputValue.split('.');
        if (dotSplit.length > 1 && dotSplit[1].length >= indexNo) {
            return false;
        }
        return true;
    }
    return false;
}

function capitalLettersAndSpecialCharactersOnly(evt) {
    var charCode = (evt.which) ? evt.which : evt.keyCode;
    if ((charCode >= 65 && charCode <= 90) || (charCode >= 33 && charCode <= 47) || (charCode >= 58 && charCode <= 64) || (charCode >= 91 && charCode <= 96) || (charCode >= 123 && charCode <= 126) || charCode === 32) {
        return true;
    }
    return false;
}

function hindiOnly(evt) {
    var charCode = (evt.which) ? evt.which : evt.keyCode;
    if ((charCode >= 2309 && charCode <= 2361) || charCode === 32) {
        return true;
    }
    return false;
}

function hindiAndSpecialCharactersOnly(evt) {
    var charCode = (evt.which) ? evt.which : evt.keyCode;
    if ((charCode >= 2309 && charCode <= 2361) || (charCode >= 33 && charCode <= 47) || (charCode >= 58 && charCode <= 64) || (charCode >= 91 && charCode <= 96) || (charCode >= 123 && charCode <= 126) || charCode === 32) {
        return true;
    }
    return false;
}
// end by akash

// For Insert Operation Confirmation.
//$('.SubmitConfrimation').on('click', function (e) {
//    debugger;
//    e.preventDefault();
//    var form = $('.pt_upld_page_frm');
//    swal.fire({
//        text: "Do you want to save this record?",
//        type: "warning",
//        showCancelButton: true,
//        confirmButtonColor: "#DD6B55",
//        confirmButtonText: "Yes, submit it!",
//        closeOnConfirm: false
//    }).then(function (isConfirm) {
//        if (isConfirm.dismiss !== "cancel" && isConfirm.dismiss !== "esc") {
//            debugger;
//            form.submit();
//        }
//        else {
//            return false;
//        }
//    });
//    return false;
//});

$('.SubmitConfrimation').on('click', function (e) {
    e.preventDefault();
    var form = $('.pt_upld_page_frm');
    var msg = null;
    var val = this.id;
    if (val == "save-btn") {
        msg = "Do you want to Save this record?";
        val = "";
    }
    if (val == "update-btn") {
        msg = "Do you want to Edit Details?";
        val = "";
    }
    swal.fire({
        text: msg,
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes",
        // closeOnConfirm: false
    }).then(function (isConfirm) {
        if (isConfirm.dismiss !== "cancel" && isConfirm.dismiss !== "esc") {
            debugger;
            form.submit();
        }
        else {
            return false;
        }
    });
    msg = "";
    return false;
});
msg1 = "";
function ButtonCall(id, formid) {
    debugger;
    var val = id;
    if (val == "save-btn") {
        msg1 = "Do you want to Save this record?";
        val = "";
    }
    if (val == "update-btn") {
        msg1 = "Do you want to Edit Details?";
        val = "";
    }
    swal.fire({
        text: msg1,
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes!",
        //closeOnConfirm: true
    }).then(function (isConfirm) {
        if (isConfirm.dismiss !== "cancel" && isConfirm.dismiss !== "esc") {
            debugger;
            var formn = $('#' + formid);
            formn.submit();
        }
        else {
            return false;
        }
    });
    msg = "";
    return false;
}

//sadhana only for school class master
function hindiAndSpecialCharacters() {

    var key = window.event.keyCode;
    var allowed = 'अआइईउऊऋएऐऑओऔकखगघचछजझञटठडढणतथदधनपफबभमयरलवशषसह़़करहसनमतपलयबदवजएगचथअऔउशडखभआटछधफइषघईझठणओढऊऐऑञऋँंः़ािीुूृॅेैॉोौ्ाेाेींि्ोैुू़ँौॉृःॅ - 0123456789';
    return allowed.indexOf(String.fromCharCode(key)) != -1;
}
function lettersAndnumbersOnly(evt) {
    var charCode = event.keyCode;
    if (charCode == 45 || (charCode > 64 && charCode < 91) || (charCode > 96 && charCode < 123) || charCode == 8 || charCode == 32 || (charCode >= 48 && charCode <= 57))
        return true;
    else
        return false;
}

function lettersAndNumbersOnlyOnPaste(evt) {
    // Prevent the default paste behavior
    evt.preventDefault();
    // Get the pasted text from the clipboard
    var clipboardData = (evt.clipboardData || window.clipboardData).getData("text");
    // Regular expression to allow only letters, numbers, spaces, and hyphens
    var validText = clipboardData.replace(/[^a-zA-Z0-9 -]/g, "");
    // Insert the filtered text into the input
    var inputField = evt.target;
    var start = inputField.selectionStart;
    var end = inputField.selectionEnd;
    // Update the value of the input field
    inputField.value =
        inputField.value.substring(0, start) + validText + inputField.value.substring(end);
    // Move the cursor to the end of the pasted content
    inputField.setSelectionRange(start + validText.length, start + validText.length);
}

function hindiAndSpecialCharactersOnPaste(evt) {
    // Prevent the default paste behavior
    evt.preventDefault();
    // Get the pasted text from the clipboard
    var clipboardData = (evt.clipboardData || window.clipboardData).getData("text");
    // Regular expression to allow only letters, numbers, spaces, and hyphens
    var validText = clipboardData.replace(/[^अआइईउऊऋएऐऑओऔकखगघचछजझञटठडढणतथदधनपफबभमयरलवशषसह़़करहसनमतपलयबदवजएगचथअऔउशडखभआटछधफइषघईझठणओढऊऐऑञऋँंः़ािीुूृॅेैॉोौ्ाेाेींि्ोैुू़ँौॉृःॅ 0-9 -]/g, "");
    // Insert the filtered text into the input
    var inputField = evt.target;
    var start = inputField.selectionStart;
    var end = inputField.selectionEnd;
    // Update the value of the input field
    inputField.value =
        inputField.value.substring(0, start) + validText + inputField.value.substring(end);
    // Move the cursor to the end of the pasted content
    inputField.setSelectionRange(start + validText.length, start + validText.length);
}

//only for subject , medium and degignation master ( (-,/)+)
function HindiWithsomeSpecialCharacters() {

    var key = window.event.keyCode;
    var allowed = 'अआइईउऊऋएऐऑओऔकखगघचछजझञटठडढणतथदधनपफबभमयरलवशषसह़़करहसनमतपलयबदवजएगचथअऔउशडखभआटछधफइषघईझठणओढऊऐऑञऋँंः़ािीुूृॅेैॉोौ्ाेाेींि्ोैुू़ँौॉृःॅ (-,/)+';
    return allowed.indexOf(String.fromCharCode(key)) != -1;
}
function lettersWithsomeSpecialCharacters() {
    var charCode = event.keyCode;
    if ((charCode > 64 && charCode < 91) || (charCode > 96 && charCode < 123) || charCode == 8 || charCode == 32 || charCode == 40 || charCode == 41 || charCode == 44 || charCode == 45 || charCode == 43 || charCode == 47)
        return true;
    else
        return false;
}



//sadhana

//Rohit

function lettersWithSomeSpecialCharactersNum(event) {
    var key = event.key;
    if (
        (key >= 'A' && key <= 'Z') ||   // Uppercase letters
        (key >= 'a' && key <= 'z') ||   // Lowercase letters
        (key >= '0' && key <= '9') ||   // Numbers
        key === 'Backspace' ||          // Backspace
        key === ' ' ||                  // Space
        key === '(' ||                  // Open parenthesis
        key === ')' ||                  // Close parenthesis
        key === ',' ||                  // Comma
        key === '-' ||                  // Hyphen
        key === '+' ||                  // Plus
        key === '/'                     // Forward slash
    ) {
        return true;
    } else {
        return false;
    }
}


function HindilettersWithSomeSpecialCharactersNum(event) {
    var key = event.key;
    var charCode = key.charCodeAt(0);

    if (
        (charCode >= 0x0900 && charCode <= 0x097F) ||  // Hindi characters (Devanagari Unicode range)
        (key >= '0' && key <= '9') ||                  // Numbers
        key === 'Backspace' ||                         // Backspace
        key === ' ' ||                                 // Space
        key === '(' ||                                 // Open parenthesis
        key === ')' ||                                 // Close parenthesis
        key === ',' ||                                 // Comma
        key === '-' ||                                 // Hyphen
        key === '+' ||                                 // Plus
        key === '/'                                     // Forward slash
    ) {
        return true;
    } else {
        return false;
    }
}


//Rohit













