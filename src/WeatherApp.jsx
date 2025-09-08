import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        city:"WonderLand",
        temp: 29.78 ,
        tempMin: 29.78,
        tempMax: 29.78,
        humidity: 67,
        feelsLike : 33.84,
        weather: "clear sky",
    });

    let updateInfo = (result) => {
        setWeatherInfo(result);
    }
    return (
    <div>
        <h2>Weather App</h2>


          <SearchBox update = {updateInfo}/><br/>
          <InfoBox info = {weatherInfo}/>
    </div>
  

    );
}