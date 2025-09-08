import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({info}){

    const INIT_URL = "https://plus.unsplash.com/premium_photo-1719476096371-d595d60e3b09?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const HOT_URL = "https://media.istockphoto.com/id/993738504/photo/hot-summer-or-heat-wave-background-orange-sky-with-glowing-sun.webp?a=1&b=1&s=612x612&w=0&k=20&c=1IskXMd6chXw67mlQGyoMkzpecOeO3srG19LLfjaCzI=";
    const COLD_URL="https://plus.unsplash.com/premium_photo-1668875380784-b36b935a1e95?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29sZCUyMHdlYXRoZXIlMjBmcmVlJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D";
    const RAIN_URL="https://images.unsplash.com/photo-1558920778-a82b686f0521?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHJhaW4lMjBmcmVlJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D";

      return (<div className="InfoBox">
           
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80? 
          RAIN_URL: 
          info.temp>15? 
          HOT_URL: 
          COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {info.city} 
         {info.humidity>80? <ThunderstormIcon/>: 
         info.temp>15? <SunnyIcon/>:
         <AcUnitIcon />
         }
        </Typography>
        <Typography 
        variant="body2" sx={{ color: 'text.secondary' }} component="div">
          <p>Temperature = {info.temp}&deg;C</p>
          <p>Humidity = {info.humidity}</p>
          <p>Min Temperature = {info.tempMin}&deg;C</p>
          <p>Max Temperature = {info.tempMax}&deg;C</p>
          <p>The weather can be described as <i>{info.weather}</i> and it  Feels Like {info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>
      
    </Card>
            </div>)
}