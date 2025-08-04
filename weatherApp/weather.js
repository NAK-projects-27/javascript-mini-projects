const weatherform = document.querySelector(".weatherform");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const APIkey = "59205034ed1ebd5ea97edc38ffcae658";

weatherform.addEventListener("submit", async event =>{
    event.preventDefault();
    const city = cityInput.value;

    if(city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);


        }
        catch (error){
            console.error(error);
            displayError(error);
        }

    }
    else{
        displayError("Please enter city name");
    }

});

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIkey}`;
    const response = await fetch(apiUrl);
    console.log(response);
    if(!response.ok){
        throw new Error("could not fetch data");
    }
    const data =  await response.json();
    return data;
}

function displayWeatherInfo(data){
    const {name:city, main : {temp,humidity}, weather : [{description,id}]} = data;

    console.log(data);
    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humidityDisplay.textContent = `Humidity : ${humidity}%`;
    descDisplay.textContent = `${description}`;
    weatherEmoji.textContent = getWeatherEmoji(id);


    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDiplay");
    descDisplay.classList.add("weatherDesc");
    weatherEmoji.classList.add("weatherEmoji");


    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);

    const { coord: { lat, lon } } = data;
    currentCoordinates = [lat, lon]; // Store for map


}

function getWeatherEmoji(weatherId){
    switch(true){
        case (weatherId >=200 && weatherId < 300) :
            return "⛈️";
        case (weatherId >=300 && weatherId < 400) :
            return "🌧️";
        case (weatherId >=500 && weatherId < 600) :
            return "🌧️";
        case (weatherId >=600 && weatherId < 700) :
            return "❄️";
        case (weatherId >=700 && weatherId < 800) :
            return "😶‍🌫️";
        case(weatherId === 800):
            return "☀️";
        case (weatherId >= 801 && weatherId < 810):
            return "☁️";
        default :
            return "❓";
        

    }

}

function displayError(message){

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);

}

let currentCoordinates = null;
let map = null;
let marker = null;

const mapButton = document.getElementById("mapButton");
const mapDiv = document.getElementById("map");

mapButton.addEventListener("click", () => {
    if (!currentCoordinates) {
        alert("Please fetch weather first.");
        return;
    }

    mapDiv.style.display = "block";

    if (!map) {
        map = L.map('map').setView(currentCoordinates, 10);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);
    } else {
        map.setView(currentCoordinates, 10);
    }

    if (marker) {
        marker.setLatLng(currentCoordinates);
    } else {
        marker = L.marker(currentCoordinates).addTo(map);
    }

    marker.bindPopup(`Weather Location: ${cityInput.value}`).openPopup();
});
