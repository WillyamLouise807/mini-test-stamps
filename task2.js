import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.OPENWEATHER_API_KEY;

if (!API_KEY) {
  throw new Error("OPENWEATHER_API_KEY is not defined");
}

async function getWeatherForecast() {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=Jakarta&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    const forecasts = {};

    for (const item of data.list) {
      const [date, time] = item.dt_txt.split(" ");

      // ambil forecast jam 12 siang
      if (time === "12:00:00" && !forecasts[date]) {
        forecasts[date] = item.main.temp;
      }
    }

    console.log("Weather Forecast:");    

    Object.entries(forecasts)
      .slice(0, 5)
      .forEach(([date, temp]) => {
        const formattedDate = new Date(date);

        const dayName = formattedDate.toLocaleDateString("en-US", {
            weekday: "short",
        });

        const displayDate = formattedDate.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });

        console.log(`${dayName}, ${displayDate} : ${temp}°C`);
      });

  } catch (error) {
    console.error(error.message);
  }
}

getWeatherForecast();