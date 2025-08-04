(function ($) {
    showSwal = function (type, AlertIcon, btnTxt, headerMassage, massage) {
        
        'use strict';
        if (type === 'alert') {
            Swal.fire({
                title: headerMassage,
                text: massage,
                confirmButtonColor: "#00c292",
                icon: AlertIcon,
                confirmButtonText: btnTxt
            });

        } else if (type === 'confirmation-alert') {

            return new Promise((resolve) => {
                Swal.fire({
                    title: headerMassage,
                    text: massage,
                    icon: AlertIcon,
                    cancelButtonColor: "#e46a76",
                    confirmButtonColor: "#00c292",
                    showCancelButton: true,
                    confirmButtonText: btnTxt,
                })
                    .then((result) => {
                        if (result.isConfirmed) {
                            resolve(true);
                        } else {
                            resolve(false);
                        }
                    });
            });
        }
        else if (type === 'auto-close') {
            Swal.fire({
                title: headerMassage,
                text: massage,
                confirmButtonColor: "#00c292",
                icon: AlertIcon,
                timer: 4000,// Auto close in 4 sec.
                confirmButtonText: btnTxt,
            });
        }
    }
    showSwalConfirmation = function (CurdType) {
        'use strict';
        console.log(CurdType);
        const obj = new ConfirmAlertText(CurdType);
        const AlertIcon = obj.AlertIcon;
        const btnTxt = obj.btnTxt;
        const headerMassage = obj.headerMassage;
        const massage = obj.massage;
        return new Promise((resolve) => {
            Swal.fire({
                title: headerMassage,
                text: massage,
                icon: AlertIcon,
                cancelButtonColor: "#e46a76",
                confirmButtonColor: "#00c292",
                showCancelButton: true,
                confirmButtonText: btnTxt,
            })
                .then((result) => {
                    if (result.isConfirmed) {
                        resolve(true);
                    } else {
                        resolve(false);
                    }
                });
        });
    }
    class ConfirmAlertText {
        constructor(CurdType) {
            this.AlertIcon = 'question';
            this.headerMassage = '';
            if (CurdType === 'Save') {
                this.btnTxt = 'Save';
                this.massage = 'Do you want to save this record?';
            } else if (CurdType === 'Update') {
                this.btnTxt = 'Update';
                this.massage = 'Are you sure you want to update this record?';
            } else if (CurdType === 'Submit') {
                this.btnTxt = 'Submit';
                this.massage = 'Are you sure you want to submit this record?';
            } else if (CurdType === 'Delete') {
                this.btnTxt = 'Delete';
                this.massage = 'Are you sure you want to delete this record?';
            } else if (CurdType === 'Generate') {
                this.btnTxt = 'Generate';
                this.massage = 'Are you sure you want to generate this record?';
            }
            else if (CurdType === 'Hold') {
                this.btnTxt = 'Hold';
                this.massage = 'Are you sure you want to hold this record?';
            }
            else if (CurdType === 'Reset') {
                this.btnTxt = 'Reset';
                this.massage = 'Are you sure you want to reset this record?';
            } else if (CurdType === 'Upload File') {
                this.btnTxt = 'Upload File';
                this.massage = 'Are you sure you want to upload this file?';
            }
            else if (CurdType === 'Login') {
                this.btnTxt = 'Login';
                this.massage = 'You Are Already Logged-In. Do you Want To logout From Previos Login Session';
            }
            else if (CurdType === 'Approve') {
                this.btnTxt = 'Approve';
                this.massage = 'Do you want to approve this record?';
            }
            else if (CurdType === 'Reject') {
                this.btnTxt = 'Reject';
                this.massage = 'Do you want to reject this record?';
            }
            else if (CurdType === 'Forward') {
                this.btnTxt = 'Forward';
                this.massage = 'Do you want to forward this record?';
            }
            else {
                this.btnTxt = '';
                this.massage = '';
            }
        }
    }
    GetDefaultText = function () {
        const AlertIconAndText = {
            //Alert type
            alertType: 'auto-close',
            // Code
            successCode: '1',
            warningCode: '2',
            errorCode: '3',

            // Icon
            successCodeIcon: 'success',
            warningCodeIcon: 'warning',
            errorCodeIcon: 'warning',

            // Button
            successCodeBtnTxt: 'Ok',
            warningCodeBtnTxt: 'Ok',
            errorCodeBtnTxt: 'Ok',

            // Header Massage
            successCodeHeaderMsg: 'Success!',
            warningCodeHeaderMsg: 'Warning!',
            errorCodeHeaderMsg: 'Error!',
            InvalidCodeHeaderMsg: 'Invalid',

            // Massage
            SaveMassage: 'Record saved successfully.',
            UpdateMassage: 'Record updated successfully.',
            SubmitMassage: 'Record submitted successfully.',
            DeleteMassage: 'Record deleted successfully.',
            // Other
            notFoundMsg: 'Record not found.',
            alreadyMsg: 'Already exists.',
            alreadyMsg1: 'Number is not in the valid range.',
            errorMsg: 'Please, try after sometime.',
            minMaxValue: 'Minimum amount must be greater than maximum amount.',
            DateValidation: 'ToDate must be greater than or equal to the FromDate and Month must be same(ex : 01/01/2021 - 31/01/2021)',
             DateValidationVar: '[ToDate] must be greater than or equal to the [FromDate] must be same(ex : 01/01/2021 - 31/01/2021)'
        };

        return AlertIconAndText
    }
    GetMYYYYtoMonthNo = function (monthAbbreviation) {
        // Convert the month name to lowercase for case insensitivity
        monthAbbreviation = monthName.toLowerCase();
        // Check the month abbreviation and return the corresponding numeric value
        switch (monthAbbreviation) {
            case "jan":
                return "01"; // Return the month value as a string
            case "feb":
                return "02";
            case "mar":
                return "03";
            case "apr":
                return "04";
            case "may":
                return "05";
            case "jun":
                return "06";
            case "jul":
                return "07";
            case "aug":
                return "08";
            case "sep":
                return "09";
            case "oct":
                return "10";
            case "nov":
                return "11";
            case "dec":
                return "12";
            default:
                return monthAbbreviation; // Return the lowercase month abbreviation if not recognized
        }
    }
})(jQuery);


// Icon => success, error, warning, info, question
// How To Call Alert (alert,auto-close) => onclick="showSwal('auto-close','success','Back','Successful !','Data successfully saved');"
// How To Call Alert (confirmation-alert) =>
    // function confirmationAlert() {
    //     showSwal('confirmation-alert', 'question', 'Save', 'Confirmation!', 'Are you sure ?')
    //     .then((result) => {
    //         if (result === true) {
    //             showSwal('auto-close','success','Back','Successful !','Data successfully saved.');
    //         } else {
    //             showSwal('auto-close','error','Back','Cancelled !','Your data is safe .');
    //         }
    //     })
    //     .catch((error) => {
    //         console.error("Error:", error);
    //     });
    // }