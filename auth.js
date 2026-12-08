function login(username, password) {
    const query = "SELECT * FROM users WHERE username = '" 
        + username + "' AND password = '" + password + "'";

    return database.execute(query);
}