import React from "react";
// react icons website
// import { IconName } from "react-icons/wi";
import { WiCloudy } from "react-icons/wi"; 
import { useEffect, useState } from 'react';
import Clock from 'react-clock';
import 'react-clock/dist/Clock.css';

const Card = ({data}) => {

  const [value, setValue] = useState(new Date());
  
  useEffect(() => {
    const interval = setInterval(() => setValue(new Date()), 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);


// must know to clear empty string obj
if(JSON.stringify(data)!='{}'){

return (

// to show time use react clock npm
    <div className="ms-4 gap-1">
      {/* <p>{data.timezone}</p> */}
       <Clock value={value} />
      <h2>{data.name},{data.sys.country}</h2>
      <h1><img src={`https://openweathermap.org//img/w/${data.weather[0].icon}.png`} /> {data.main.temp}*C</h1>
      <p>{data.main.pressure}mm</p>
    <p>HUmidity:{data.main.humidity}</p>
      <p>visibility:{data.visibility}km</p>
    </div>
  );

}else {
  // if dont get data

  return(

    <h1 className="text-center">Loading...........</h1>
  );
};
};
export default Card;