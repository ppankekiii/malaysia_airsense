mapboxgl.accessToken = "pk.eyJ1IjoicHBhbmtla2tpaSIsImEiOiJjbWlqcW03MnowOTQ4M2ZzNXZsM3N4ZWd2In0.bjH2vT2lrXpgLz7bUrNK9Q";

const map = new mapboxgl.Map({
    container:'map',
    style:'mapbox://styles/mapbox/streets-v12',
    center:[101.5,3.0],
    zoom:5
});

let districtData = {};
fetch("data.json")
.then(r=>r.json())
.then(data=>{
    districtData = data;
    displaySampleDistricts();
    createLegend();
});

function displaySampleDistricts(){
    const districtDisplay = document.getElementById("districtDisplay");
    districtDisplay.innerHTML="";
    let keys = Object.keys(districtData);
    keys = keys.sort(()=>0.5 - Math.random()).slice(0,5);
    keys.forEach(name=>{
        const box = document.createElement("div");
        box.className="districtBox";
        box.style.background=districtData[name].color;
        box.innerHTML=`${name} <br>API: ${districtData[name].api} <div class="hoverNote">${districtData[name].note}</div>`;
        districtDisplay.appendChild(box);
    });
}

// Search
document.getElementById("districtSearch").addEventListener("input", function(){
    const query = this.value.toLowerCase();
    const districtDisplay = document.getElementById("districtDisplay");
    districtDisplay.innerHTML="";
    Object.keys(districtData).forEach(name=>{
        if(name.toLowerCase().includes(query)){
            const box = document.createElement("div");
            box.className="districtBox";
            box.style.background=districtData[name].color;
            box.innerHTML=`${name} <br>API: ${districtData[name].api} <div class="hoverNote">${districtData[name].note}</div>`;
            districtDisplay.appendChild(box);
        }
    });
});

// Legend
function createLegend(){
    const legend=document.getElementById("legend");
    legend.innerHTML=`
    <b>PM2.5 Levels</b><br>
    <span style="background:#00e676;width:15px;height:15px;display:inline-block;margin-right:5px;"></span> 0-50 Good<br>
    <span style="background:#ffeb3b;width:15px;height:15px;display:inline-block;margin-right:5px;"></span> 51-100 Moderate<br>
    <span style="background:#ff9800;width:15px;height:15px;display:inline-block;margin-right:5px;"></span> 101-150 Unhealthy<br>
    <span style="background:#f44336;width:15px;height:15px;display:inline-block;margin-right:5px;"></span> 151+ Dangerous
    `;
}

// Symptom Checker
document.getElementById("checkHealthBtn").addEventListener("click",()=>{
    const symptoms=document.querySelectorAll(".symptom:checked");
    const alertBox=document.getElementById("alertBox");
    const values=Array.from(symptoms).map(e=>e.value);

    if(values.length===1 && values[0]==="No Symptoms"){
        alertBox.style.display="block";
        alertBox.innerHTML="Take careee 😊";
    } else if(values.length>=1){
        alertBox.style.display="block";
        alertBox.innerHTML=`⚠️ You may be experiencing symptoms related to haze exposure.
        <br><br>
        <a href="https://www.google.com/maps/search/klinik+kesihatan+near+me" target="_blank">
        Find the nearest clinic or hospital →
        </a>`;
    } else {
        alertBox.style.display="none";
        alert("Please select at least one symptom.");
    }
});
