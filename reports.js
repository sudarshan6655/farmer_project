let farmers =
JSON.parse(localStorage.getItem("farmers")) || [];

document.getElementById("totalFarmers").textContent =
farmers.length;

document.getElementById("totalRecords").textContent =
farmers.length;

let totalLand = 0;

farmers.forEach(farmer => {

    totalLand += Number(farmer.land) || 0;

});

document.getElementById("totalLand").textContent =
totalLand;

let output = "";

farmers.forEach(farmer => {

    output += `
    <tr>
        <td>${farmer.id}</td>
        <td>${farmer.name}</td>
        <td>${farmer.village}</td>
        <td>${farmer.crop}</td>
        <td>${farmer.land}</td>
    </tr>
     `;

});

document.getElementById("reportTable").innerHTML =
output;










function exportData(){

    let farmers =
    JSON.parse(localStorage.getItem("farmers")) || [];

    let csv =
    "Name,Mobile,Village,Crop,Land\n";

    farmers.forEach(farmer => {

        csv +=
        farmer.name + "," +
        farmer.mobile + "," +
        farmer.village + "," +
        farmer.crop + "," +
        farmer.land + "\n";

    });

    let blob =
    new Blob([csv],
    {type:"text/csv"});

    let link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "Farmer_Report.csv";

    link.click();
}



let cropCount = {};

farmers.forEach(farmer => {
    let crop = farmer.crop;

    if (cropCount[crop]) {
        cropCount[crop]++;
    } else {
        cropCount[crop] = 1;
    }
});

let cropOutput = "";

for (let crop in cropCount) {
    cropOutput += `
    <tr>
        <td>${crop}</td>
        <td>${cropCount[crop]}</td>
    </tr>
    `;
}

document.getElementById("cropReportBody").innerHTML = cropOutput;


let villageCount = {};

farmers.forEach(farmer => {
    let village = farmer.village;

    if (villageCount[village]) {
        villageCount[village]++;
    } else {
        villageCount[village] = 1;
    }
});

let villageOutput = "";

for (let village in villageCount) {
    villageOutput += `
    <tr>
        <td>${village}</td>
        <td>${villageCount[village]}</td>
    </tr>
    `;
}

document.getElementById("villageReportBody").innerHTML = villageOutput;




let cropStats = {};

farmers.forEach(farmer => {

    let crop = farmer.crop;

    if(cropStats[crop]){
        cropStats[crop]++;
    }else{
        cropStats[crop] = 1;
    }

});

let statsOutput = "";

for(let crop in cropStats){

    statsOutput += `
    <div class="stat-card">
        <h3>${crop}</h3>
        <p>${cropStats[crop]} Farmers</p>
    </div>
    `;
}

document.getElementById("cropStats").innerHTML =
statsOutput;






let labels = Object.keys(cropStats);
let values = Object.values(cropStats);

new Chart(
    document.getElementById("cropChart"),
    {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Number of Farmers",
                data: values
            }]
        }
    }
);