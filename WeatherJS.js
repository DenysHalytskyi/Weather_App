let FirstWeatherInfo = document.getElementById("labelWeather");
let nameCity = document.getElementById("City");
let humidity = document.getElementById("humidity");
let pressure = document.getElementById("pressure");
let speed = document.getElementById("speed");
let deg = document.getElementById("deg");
let clouds = document.getElementById("clouds");
let imgPogoda = document.getElementById("imgPogoda");
let temperature = document.getElementById("temperature");

let cityImg = document.getElementById("labelImg");
let temperatureImg = document.getElementById("temperatureImg");
let humidityImg = document.getElementById("humidityImg");
let pressureImg = document.getElementById("pressureImg");
let speedImg = document.getElementById("speedImg");
let degImg = document.getElementById("degImg");
let cloudsImg = document.getElementById("cloudsImg");
cityImg.style.visibility = 'hidden';
temperatureImg.style.visibility = 'hidden';
humidityImg.style.visibility = 'hidden';
pressureImg.style.visibility = 'hidden';
speedImg.style.visibility = 'hidden';
degImg.style.visibility = 'hidden';
cloudsImg.style.visibility = 'hidden';





function getWeather() {
    let city = document.getElementById("inputWeather").value;
    let apiKey = "4868af2646a40261a739bb83cca2e26c";
    let url = "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + apiKey;

    // Ваш ключ API Pexels
    let apiKeyPicture = 'AxgfGwp5qJdRao9f2YxYMMIa2OlR2J1GNqbQQxlyWnHwID5Qij3Nvq2I';
    // URL-адреса запиту до API Pexels
    let urlPicture = 'https://api.pexels.com/v1/search?query=' + city + '&per_page=1';

    cityImg.style.visibility = 'visible'
    temperatureImg.style.visibility = 'visible';
    humidityImg.style.visibility = 'visible';
    pressureImg.style.visibility = 'visible';
    speedImg.style.visibility = 'visible';
    degImg.style.visibility = 'visible';
    cloudsImg.style.visibility = 'visible';

    fetch(urlPicture, {
        headers: {
            Authorization: apiKeyPicture
        }
    })
        .then(response => response.json())
        .then(data => {
            // Перевірка наявності фото в результаті запиту
            if (data.photos && data.photos.length > 0) {
                let photoUrl = data.photos[0].src.large;

                // Встановлення фото як фонового зображення для body
                document.body.style.backgroundImage = 'url(' + photoUrl + ')';
            } else {
                console.log('Фото не знайдено');
            }
        })
        .catch(error => {
            console.log('Помилка запиту до API Pexels:', error);
        });


    fetch(url)
        .then(function(response) {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error("Помилка: " + response.status);
            }
        })
        .then(function(data) {
            nameCity.textContent = city;
            FirstWeatherInfo.textContent = data.weather[0].description;

            temperature.textContent = "Температура: " + parseInt(data.main.temp - 273.15) + "°C";

            humidity.textContent = "Вологість: " + data.main.humidity + "%";
            pressure.textContent = "Тиск: " + data.main.pressure + " гектопаскаль";
            speed.textContent = "Швидкість вітру: " + data.wind.speed + "m/s";
            deg.textContent = "Напрямок вітру: " + data.wind.deg + '°';
            clouds.textContent = "Хмарність: " + data.clouds.all + "%";

            let icon = data.weather[0].icon;
            imgPogoda.src = 'http://openweathermap.org/img/w/' + icon + '.png';

        })
        .catch(function(error) {
            console.log(error);
        });
}