// Task
//Write a program to prompt the user for a password. The password should meet all these requirements:
/* ● The password must be at least 8 characters long.
● The password must contain at least one uppercase letter.
● The password must contain at least one number.
● If the password does not meet all the requirements, the program should
keep asking the user for a new password until they provide a valid one.
Your application should:
● Use readlineSync.question() to prompt a user for input.
● Prompt a user to enter a password.
● Loop through the password to ensure that it meets the password
requirements, using the appropriate iteration statement(s) to do so. Make
sure you consider how iteration affects top-to-bottom execution of your code
and when a while or do-while loop would be more appropriate.
● Return one of the following statements:
○ If the password meets the requirements, a statement to let the user
know they have been successful
○ If the password does NOT meet the requirements, a statement to let
the user know their password does not meet the requirement */


const readlineSync = require("readline-sync");

let isValid = false;

while (!isValid) {
    let password = readlineSync.question("Enter your password: ");

    let hasUppercase = false;
    let hasNumber = false;

    // Check password length first
    if (password.length >= 8) {

        // Loop through each character
        for (let i = 0; i < password.length; i++) {
            let char = password[i];

            // Check for uppercase letters
            if (char >= "A" && char <= "Z") {
                hasUppercase = true;
            }

            // Check for numbers
            if (char >= "0" && char <= "9") {
                hasNumber = true;
            }
        }

        // Validate all conditions
        if (hasUppercase && hasNumber) {
            console.log("Password accepted! You are successful.");
            isValid = true;
        } else {
            console.log(" Password does not meet the requirements. Try again.");
        }

    } else {
        console.log(" Password must be at least 8 characters long. Try again.");
    }
}


