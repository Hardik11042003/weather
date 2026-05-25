 const apiKey = "ENTER YOUR API KEY";

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');
  
const url = (city)=> `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'772f07bff2b5f8a5db489c126e3840c2'}`;


async function getWeatherByLocation(city){
     
         const resp = await fetch(url(city), {
             origin: "cros" });
         const respData = await resp.json();
     
           addWeatherToPage(respData);
          
     }

      function addWeatherToPage(data){
          const temp = Ktoc(data.main.temp);
          const feelsLike = Ktoc(data.main.feels_like);
          const humidity = data.main.humidity;
          const windSpeed = data.wind.speed;
          const pressure = data.main.pressure;

          const weather = document.createElement('div')
          weather.classList.add('weather');

          weather.innerHTML = `
          <div class="weather-header">
              <h2>
                  <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="${data.weather[0].description}" />
                  ${temp}°C
              </h2>
          </div>
          <small>${data.weather[0].main}</small>
          <div class="weather-details">
              <div class="weather-detail-item">
                  <p>🌡️ Feels Like</p>
                  <p class="value">${feelsLike}°C</p>
              </div>
              <div class="weather-detail-item">
                  <p>💧 Humidity</p>
                  <p class="value">${humidity}%</p>
              </div>
              <div class="weather-detail-item">
                  <p>💨 Wind Speed</p>
                  <p class="value">${windSpeed} m/s</p>
              </div>
              <div class="weather-detail-item">
                  <p>🔵 Pressure</p>
                  <p class="value">${pressure} hPa</p>
              </div>
          </div>
          `;

        //   cleanup 
          main.innerHTML= "";
           main.appendChild(weather);
      };


     function Ktoc(K){
         return Math.floor(K - 273.15);
     }



     form.addEventListener('submit',(e) =>{
        e.preventDefault();

        const city = search.value;

        if(city){
            getWeatherByLocation(city)
        }

     });