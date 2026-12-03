function registerUser(){

    let name =
    document.getElementById("name").value;

    let mobile =
    document.getElementById("mobile").value;

    let password =
    document.getElementById("password").value;

    localStorage.setItem("name", name);
    localStorage.setItem("mobile", mobile);
    localStorage.setItem("password", password);

    alert("Registration Successful");

    window.location.href = "login.html";
}