export default function normalizeWeather(rawWeather) {
  try {
    // Defensive check — make sure data exists
    if (
      !rawWeather ||
      typeof rawWeather !== "object" ||
      !rawWeather.temperature ||
      !Array.isArray(rawWeather.weatherInfo)
    ) {
      console.warn("normalizeWeather: Invalid data format", rawWeather);
      return null;
    }

    const { temp, metric } = rawWeather.temperature;

    // Convert to Celsius if needed
    let celsius = Number(temp);
    if (metric?.toUpperCase() === "FAHRENHEIT") {
      celsius = ((temp - 32) * 5) / 9;
    }

    // Ensure celsius is a number
    if (isNaN(celsius)) {
      console.warn("normalizeWeather: Invalid temperature", temp);
      return null;
    }

    // Find the correct weather info range
    const match = rawWeather.weatherInfo.find((info) => {
      const min = info.minTemp ?? -Infinity;
      const max = info.maxTemp ?? Infinity;
      return celsius >= min && celsius <= max;
    });

    const titleTemplate = match?.title ?? "It's {{ CELCIUS }}°C here.";
    const description = match?.description ?? "No description available.";

    // Replace placeholder
    const title = titleTemplate.replace("{{ CELCIUS }}", celsius.toFixed(1));

    return {
      temperature: celsius.toFixed(1),
      title,
      description,
    };
  } catch (error) {
    console.error("normalizeWeather error:", error);
    return null;
  }
}
