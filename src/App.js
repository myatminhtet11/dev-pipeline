import React, { useEffect, useState } from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import Form from "./components/Form";
import Card from "./components/Card";
import { api, api_key } from "./api/Allapi.js";

const App = () => {
  const [data, setdata] = useState({});
  const [country, setcountry] = useState("Bago");

  const handle = (data1) => {
    setcountry(data1);
  };

  useEffect(() => {
    fetchweather(country);
  }, [country]);

  const fetchweather = async (country) => {
    // to avoid wrong city and not to show error interface

    try {
      const res = await api.get(
        `weather?q=${country}&units=metric&appid=${api_key}`
      );
      setdata(res.data);

    } catch (error) {

      console.log("error..........")
    }

    // console.log(res);
  };

  return (
    <>
      <div className=" w-full bg-white  min-vh-100 d-flex justify-content-center align-items-center">
        <div className="shadow-lg bg-gray  p-5">
          <Form handle={handle} />
          <Card data={data} />
        </div>
      </div>
    </>
  );
};

export default App;

// this is password of openweather website
// SE)RiqP*v$T46e.
//  https:api.openweathermap.org/data/2.5/weather?q=London&appid={cfc4a892ac4ccf02d84b8b95ce5ae3e1}
// this is api key
// 92f2d443f9461829ec4e3a1ed3519aa3
