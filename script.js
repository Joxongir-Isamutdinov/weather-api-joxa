const apiKey = "8cd65a61ec204138b28df8556b86b58c";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const bgVideo = document.getElementById("bgVideo");

async function checkWeather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}&lang=uz`;
    
    try {
        const response = await fetch(apiUrl);
        
        if(response.status === 404) {
            alert("Kechirasiz, bunday shahar yoki qishloq topilmadi!");
            return;
        }
        
        const data = await response.json();

        document.getElementById("location").innerHTML = `${data.name}, ${data.sys.country}`;
        document.getElementById("temperature").innerHTML = Math.round(data.main.temp * 10) / 10;
        document.getElementById("description").innerHTML = data.weather[0].description;
        
        const iconCode = data.weather[0].icon;
        document.getElementById("icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        const status = data.weather[0].main;
        
        if (status === "Clear") {
            bgVideo.src = "videos/clear.mp4";
        } else if (status === "Clouds") {
            bgVideo.src = "videos/clouds.mp4";
        } else if (status === "Rain" || status === "Drizzle") {
            bgVideo.src = "videos/rain.mp4";
        } else if (status === "Snow") {
            bgVideo.src = "videos/snow.mp4";
        } else {
            bgVideo.src = "videos/default.mp4";
        }

    } catch (error) {
        console.error("Xatolik:", error);
    }
}

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if(city) checkWeather(city);
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = cityInput.value.trim();
        if(city) checkWeather(city);
    }
});

checkWeather("Tashkent");