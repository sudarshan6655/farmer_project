let farmers =
JSON.parse(localStorage.getItem("farmers")) || [];

document.getElementById("totalFarmers").textContent =
farmers.length;

document.getElementById("totalRecords").textContent =
farmers.length;

let crops = new Set();

farmers.forEach(farmer => {
    crops.add(farmer.crop);
});

document.getElementById("activeCrops").textContent =
crops.size;
