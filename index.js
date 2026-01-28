const city = process.argv.slice(2).join(" ");
// const city = "india";

if (!city) {
  console.error("❌ Please provide a city name.");
  process.exit(1);
}

const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

async function getWeather() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    const current = data.current_condition[0];

    console.log(
      `🌤 Weather in ${city}: ${current.temp_C}°C, ${current.weatherDesc[0].value}`
    );
  } catch (error) {
    console.error("⚠️ Error fetching weather:", error.message);
  }
}

getWeather();