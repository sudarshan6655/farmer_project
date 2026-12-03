function saveFarmer(){
    
    let editIndex =
    document.getElementById("editIndex").value;
 
    let name =
    document.getElementById("name").value;

    let mobile =
    document.getElementById("mobile").value;

    let village =
    document.getElementById("village").value;

    let crop =
    document.getElementById("crop").value;

    let land =
    document.getElementById("land").value;

    let farmer = {
        id:"FARM" + Date.now(),
        name,
        mobile,
        village,
        crop,
        land
    
    };

    let farmers =
    JSON.parse(localStorage.getItem("farmers"))
    || [];

    if(editIndex === ""){
    farmers.push(farmer);
}
else{
    farmers[editIndex] = farmer;
}

    localStorage.setItem(
        "farmers",
        JSON.stringify(farmers)
    );

    alert("Farmer Record Saved Successfully");
    
    window.location.href="records.html";

}