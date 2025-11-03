import axios from "axios";

export const api=axios.create(
{
    baseURL:"https://api.openweathermap.org/data/2.5/"

}

)
 
export const api_key="29cc0b62cef6adf9dac95e25fe070112"

// https://api.openweathermap.org/data/2.5/weather?q=Yangon&appid=29cc0b62cef6adf9dac95e25fe070112