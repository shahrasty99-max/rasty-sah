// REGISTER

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("registerEmail").value;

        const password =
            document.getElementById("registerPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const message =
            document.getElementById("registerMessage");


        if (password !== confirmPassword) {

            message.textContent =
                "Passwords do not match.";

            return;
        }


        const user = {
            name: name,
            email: email,
            password: password
        };


        localStorage.setItem(
            "dressLoopUser",
            JSON.stringify(user)
        );


        message.style.color = "green";

        message.textContent =
            "Account created successfully!";


        setTimeout(function() {

            window.location.href = "login.html";

        }, 1500);

    });
}



// LOGIN

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;


        const errorMessage =
            document.getElementById("errorMessage");


        const user =
            JSON.parse(
                localStorage.getItem("dressLoopUser")
            );


        let attempts =
            Number(
                localStorage.getItem("loginAttempts")
            ) || 0;


        const lockedUntil =
            Number(
                localStorage.getItem("lockedUntil")
            ) || 0;


        // Check whether account is locked

        if (Date.now() < lockedUntil) {

            const remaining =
                Math.ceil(
                    (lockedUntil - Date.now()) / 1000
                );

            errorMessage.textContent =
                "Account locked. Try again in "
                + remaining
                + " seconds.";

            return;
        }


        // Check login details

        if (
            user &&
            email === user.email &&
            password === user.password
        ) {

            localStorage.setItem(
                "loginAttempts",
                "0"
            );


            localStorage.setItem(
                "loggedIn",
                "true"
            );


            window.location.href =
                "dashboard.html";

        }

        else {

            attempts++;

            localStorage.setItem(
                "loginAttempts",
                attempts
            );


            if (attempts >= 3) {

                const lockTime =
                    Date.now() + (30 * 1000);

                localStorage.setItem(
                    "lockedUntil",
                    lockTime
                );

                errorMessage.textContent =
                    "Too many failed attempts. "
                    + "Your account is locked for 30 seconds.";

            }

            else {

                errorMessage.textContent =
                    "Incorrect email or password. "
                    + (3 - attempts)
                    + " attempts remaining.";

            }

        }

    });

}