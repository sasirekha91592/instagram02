function follow() {
    document.getElementById("followBtn").innerHTML = "Following";
}

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "dharaneesh" && password === "0101") {
        window.location.href = "index.html";
    } else {
        document.getElementById("message").innerHTML =
        "Invalid Username or Password";
    }
}