const inputbox = document.querySelector(".inputbox");
const searchbtn = document.querySelector(".searchbtn");
const weatherimg = document.querySelector(".weatherimg");
const temp = document.querySelector(".temp");
const description = document.querySelector(".description");
const humidity = document.getElementById("humidity");
const windspeed = document.getElementById("windspeed");
const error = document.querySelector(".error");
const weatherbody = document.querySelector(".weatherbody");

async function checkWeather(city){
    const apiKey = "f28b295f23416dc831cc1877ffa6c94d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);

    if(data.cod == "404"){
        error.style.display = "flex";
        weatherbody.style.display = "none";
        return;
    }

    error.style.display = "none";
    weatherbody.style.display = "block";
    temp.innerText = Math.round(data.main.temp - 273.15) + "°C";
    description.innerHTML = data.weather[0].description;
    humidity.innerHTML= data.main.humidity + "%";
    windspeed.innerHTML = data.wind.speed + "km/h";

    if(data.weather[0].main == "Clouds"){
        weatherimg.src = "asset/cloud.png";}
    else if(data.weather[0].main == "Clear"){
        weatherimg.src = "asset/clear.png";}
    else if(data.weather[0].main == "Rain"){
        weatherimg.src = "asset/rain.png";}
    else if(data.weather[0].main == "Snow"){
        weatherimg.src = "asset/snow.png";}
    else if(data.weather[0].main == "Mist"){
        weatherimg.src = "asset/mist.png";}
    else if(data.weather[0].main == "Smoke"){
        weatherimg.src = "asset/smoke.png";}
    }

searchbtn.addEventListener("click", () => {checkWeather(inputbox.value)});