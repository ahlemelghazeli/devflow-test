function validatePassword(password) {
    if (!password) {
        return false;
    }

    return password.length >= 8;
}

function login(username, password) {
    if (username == "admin" && password == "admin123") {
        return true;
    }

    return false;
}