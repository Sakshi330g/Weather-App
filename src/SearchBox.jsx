import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';

export default  function SearchBox({update}){
    const API_URL = "http://api.openweathermap.org/geo/1.0/direct";
    const API_KEY = import.meta.env.VITE_API_KEY;
    const API_URL_MAIN = "https://api.openweathermap.org/data/2.5/weather";

    let [city, setCity] = useState("");
    let [error, setError] = useState(false);


    let getWeatherInfo = async() => {
    try{
     let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
     let jsonResponse =  await response.json();
     let longitude = jsonResponse[0].lon;
     let latitude = jsonResponse[0].lat;

     let weatherResponse = await fetch(`${API_URL_MAIN}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`);
     let jsonWeather = await weatherResponse.json();

     //console.log(jsonWeather);

     let result ={
        city: city,
        temp: jsonWeather.main.temp,
        tempMin: jsonWeather.main.temp_min,
        tempMax: jsonWeather.main.temp_max,
        humidity: jsonWeather.main.humidity,
        feelsLike : jsonWeather.main.feels_like,
        weather: jsonWeather.weather[0].description,
     };

     console.log(result);
     return result;
    }catch(err){
        throw err;
    }

    }

    

    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        try{
        event.preventDefault();
        setError(false);
        console.log(city);
        let info = await getWeatherInfo();
        update(info);
        setCity("");
        }catch(err){
            setError(true);
        }
    }


    return(<div className='SearchBox'>
       
        <form onSubmit={handleSubmit}>
              <TextField 
              id="city"
               label="City Name"
                variant="outlined" required
                value={city} onChange={handleChange}/>
        <br/><br/>
        <Button variant="contained"
        type='submit'
         >
        Search
      </Button>
      {error && <p style={{color: "red"}}>No such place exists!!!</p>}
        </form>
    </div>)
}