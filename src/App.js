import axios from "axios"; // import axios module
import { useState } from "react";

import "./App.css";

function App() {

  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);
 
  const HandleSearch = (event) => {
    if (event.key === "Enter") {
      const trimmed = query.trim();
        if (!trimmed) return;

          setIsLoading(true);

          axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${trimmed}&appid=28e5b21c2ca62c90b81aff4367d70f29&units=metric`, {
            })
            .then((response) => {
              const res = response.data;
              const data = {
                n: res.name,
                temp: res.main.temp,
                condition: res.weather[0].description,
                img: res.weather[0].icon
              };
              setWeather(data);
              setErr("");
            })
            .catch((e) => {
              setErr(e?.response?.status === 404 ? "No weather data" : "Fetch failed");
            })
            .finally(() => setIsLoading(false));
    };
  }
   
  
  return (
    <div className="container">
      <header>
        <h2 className="title">Weather App</h2>
      </header>
      <section className="input-container">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={HandleSearch}
          placeholder="Enter Location and Press Enter"
          />

      </section>
     
      <div className="weather-display-container">
        {isLoading && !weather && (<small className="loading-msg">Loading weather data...</small>)}
          { !err && weather && <h3 className="name">{weather.n}</h3> }
          { !err && weather && <h3 className="temp">{weather.temp}°C</h3> }
          { !err && weather && <h3 className="condition">{weather.condition}</h3> }

        {err && (
          <section className="err-display-container">
            <small className="err-msg">{err}</small>
          </section>
        )}
      </div>
    </div>
  );
}

export default App;
