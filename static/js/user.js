// User Login

const userLoginForm = document.getElementById('loginUserForm');
if (userLoginForm) {
    userLoginForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const userLoginData = new FormData(event.target)
        const payload = new URLSearchParams(userLoginData);

        try {
            const response = await fetch('/api/user/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: payload.toString()
            });
            const response_json = await response.json();

            if (response.ok) {
                document.cookie = `user_access_token=${response_json.access_token}; path=/`;
                window.location.href = '/todos/todo.html';
            } else {
                const loginFailInfo = document.getElementById('loginInfoBox');
                if (loginFailInfo) {
                    loginFailInfo.textContent = response_json.detail;
                    loginFailInfo.classList.remove('d-none');
                    loginFailInfo.classList.add('alert-danger');
                }
            }
        } catch (error) {
            console.error('User Login Error:', error);
            alert(`An error occurred. Please try again: ${error.message}`);
        }
    });
}


// User Registration

const userRegisterForm = document.getElementById('registerUserForm');
if (userRegisterForm) {
    userRegisterForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        const userRegisterData = Object.fromEntries(new FormData(event.target));

        const registerFailInfo = document.getElementById('registerInfoBox');
        if (userRegisterData.password !== userRegisterData.confirmPassword) {
            if (registerFailInfo) {
                registerFailInfo.textContent = "Passwords do not match"
                registerFailInfo.classList.remove('d-none');
                registerFailInfo.classList.add('alert-danger');
            }
            return;
        }

        const payload = {
            email: userRegisterData.email,
            username: userRegisterData.username,
            first_name: userRegisterData.firstname,
            last_name: userRegisterData.lastname,
            password: userRegisterData.password
        };

        try {
            const response = await fetch('/api/user/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert("Register Successfully! Please login");
                window.location.href = '/user/login.html';
            } else {
                const error = await response.json();
                let errMsg = "";

                // Handle Pydantic 422 Error
                if (response.status === 422) {
                    error.detail.forEach(item => {
                        let locField = item.loc;
                        if (locField[0] === "body") {
                            locField = locField.slice(1);
                        }
                        errMsg += `${locField.join(".")}: ${item.msg}\n`;
                    })
                }
                // Handle Other Error
                else {
                    errMsg = error.detail;
                }

                if (registerFailInfo) {
                    registerFailInfo.textContent = errMsg
                    registerFailInfo.classList.remove('d-none');
                    registerFailInfo.classList.add('alert-danger');
                }
            }
        } catch (error) {
            console.error('User Register Error:', error);
            alert(`An error occurred. Please try again: ${error.message}`);
        }
    });
}


// Modify Password

const changePasswordForm = document.getElementById('changePasswordForm');
if (changePasswordForm) {
    changePasswordForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        const changePasswordData = Object.fromEntries(new FormData(event.target));

        const changePasswordFailInfo = document.getElementById('changePasswordInfoBox');
        if (changePasswordData.newPassword !== changePasswordData.confirmPassword) {
            if (changePasswordFailInfo) {
                changePasswordFailInfo.textContent = "New Password and Confirm Password do not match"
                changePasswordFailInfo.classList.remove('d-none');
                changePasswordFailInfo.classList.add('alert-danger');
            }
            return;
        }

        const payload = {
            old_password: changePasswordData.oldPassword,
            new_password: changePasswordData.newPassword
        };

        try {
            const response = await fetch('/api/user/update', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${getUserAccessToken()}`
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert("Modify Password Successfully!");
                window.location.href = '/todos/todo.html';
            } else {
                const error = await response.json();
                let errMsg = "";

                // Handle Pydantic 422 Error
                if (response.status === 422) {
                    error.detail.forEach(item => {
                        let locField = item.loc;
                        if (locField[0] === "body") {
                            locField = locField.slice(1);
                        }
                        errMsg += `${locField.join(".")}: ${item.msg}\n`;
                    })
                }
                // Handle Other Error
                else {
                    errMsg = error.detail;
                }

                if (changePasswordFailInfo) {
                    changePasswordFailInfo.textContent = errMsg
                    changePasswordFailInfo.classList.remove('d-none');
                    changePasswordFailInfo.classList.add('alert-danger');
                }
            }
        } catch (error) {
            console.error('User Register Error:', error);
            alert(`An error occurred. Please try again: ${error.message}`);
        }
    });
}


// User Logout

function logoutUser() {
    window.location.href = '/user/redirectToLogin.html';
}