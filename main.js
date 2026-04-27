const apikey = "e6844616c4efd6b88d721c3f89179b1f";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".searchbaar input");
const searchbtn = document.querySelector(".searchbaar button");
const icon = document.querySelector(".icon");
const sunrise = document.querySelector(".sunrise");
const sunset = document.querySelector(".sunset");
const cities = document.querySelector(".city");
const temperature = document.querySelector(".temp");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const heading = document.querySelector(".mainHead");


function unixToIST(time) {
  let date = new Date(time * 1000);
  let istOffset = 5.5 * 60 * 60 * 1000;
  let istDate = new Date(date.getTime() + istOffset);
  let hours = istDate.getUTCHours().toString().padStart(2, "0");
  let minutes = istDate.getUTCMinutes().toString().padStart(2, "0");
  let seconds = istDate.getUTCSeconds().toString().padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

async function checkWeather(city = "delhi") {
  var response;
  if((searchBox.value.toLowerCase()=="india") ||(searchBox.value=="")){
    
  response = await fetch(apiUrl +"delhi"+ `&appid=${apikey}`);

  }
else{

     response = await fetch(apiUrl + city + `&appid=${apikey}`);
  }
  var data = await response.json();
  console.log(data);

  if (data.cod == 404 ) {
    alert("please enter correct city name");
    cities.innerHTML = "delhi";
    humidity.innerHTML = "31%";
    wind.innerHTML = "1.03Km/h";
    temperature.innerHTML = "30°C";
  } else {

      cities.innerHTML = data.name;
    temperature.innerHTML = Math.round(data.main.temp) + "°C";
    humidity.innerHTML = data.main.humidity + "%";
    wind.innerHTML = data.wind.speed + "Km/h";

     let head = data.weather[0];
  heading.innerHTML = head.main;
    
  let sunriseTime = data.sys.sunrise;
  let sunsetTime = data.sys.sunset;
  
  let sunriseIST = unixToIST(sunriseTime);
  let sunsetIST = unixToIST(sunsetTime);

  sunrise.innerHTML =  sunriseIST;
  sunset.innerHTML = sunsetIST;

    if (data.weather[0].main == "Clouds") {
      icon.src = "clouds.png";
    } else if (data.weather[0].main == "Rain") {
      icon.src='rain.png'

    }
    else if(data.weather[0].main=='Haze')
    {
      icon.src='Haze.png'
    }
     else 
    {
      icon.src = "pngwing.com.png";
    }
  }
    

  let inp = document.querySelector("#inpbox");
  inp.value = "";
}

searchbtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
checkWeather();
