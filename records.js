let farmers =
JSON.parse(localStorage.getItem("farmers")) || [];

displayFarmers();

function displayFarmers(){

    let output = "";

    farmers.forEach((farmer,index)=>{

        output += `
        <tr>
            <td>${farmer.id}</td>
            <td>${farmer.name}</td>
            <td>${farmer.mobile}</td>
            <td>${farmer.village}</td>
            <td>${farmer.crop}</td>
            <td>${farmer.land}</td>

            <td>
                <button onclick="editFarmer(${index})">
                Edit
                </button>

                <button class="delete-btn"
                onclick="deleteFarmer(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("recordsBody")
    .innerHTML = output;
}
function editFarmer(index){

    let farmers =
    JSON.parse(localStorage.getItem("farmers")) || [];

    let farmer = farmers[index];

    let newName =
    prompt("Edit Name", farmer.name);

    let newMobile =
    prompt("Edit Mobile", farmer.mobile);

    let newVillage =
    prompt("Edit Village", farmer.village);

    let newCrop =
    prompt("Edit Crop", farmer.crop);

    let newLand =
    prompt("Edit Land", farmer.land);

    farmers[index] = {
        name: newName,
        mobile: newMobile,
        village: newVillage,
        crop: newCrop,
        land: newLand
    };

    localStorage.setItem(
        "farmers",
        JSON.stringify(farmers)
    );

    displayFarmers();
}

function deleteFarmer(index){

    farmers.splice(index,1);

    localStorage.setItem(
        "farmers",
        JSON.stringify(farmers)
    );

    displayFarmers();
}

function searchFarmer(){

    let search =
    document.getElementById("search")
    .value.toLowerCase();

    let rows =
    document.querySelectorAll("#recordsBody tr");

    rows.forEach(row=>{

        let name =
        row.children[0]
        .textContent
        .toLowerCase();

        if(name.includes(search)){
            row.style.display="";
        }
        else{
            row.style.display="none";
        }

    });
}

