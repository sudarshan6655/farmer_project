function loginUser(){

    let mobile =
    document.getElementById("mobile").value;

    let password =
    document.getElementById("password").value;

    let savedMobile =
    localStorage.getItem("mobile");

    let savedPassword =
    localStorage.getItem("password");

    if(mobile === savedMobile &&
       password === savedPassword){

        alert("Login Successful");

        window.location.href =
        "dashboard.html";

    }else{

        alert("Invalid Mobile Number or Password");
    }
}