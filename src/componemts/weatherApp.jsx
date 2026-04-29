import { useEffect, useState } from "react"
import WeatherForm from "./weatherform"
import WeatherInfo from "./weatherInfo"
import Loader from "./loader"


const  WEATHERAPI_KEY = "a9684c9b131e4603aa2142819251209"
const WEATHERAPI_URL = 'https://api.weatherapi.com/v1/current.json?aqui?=no'

export default function WeatherApp(){

    const [weather, setWeather] = useState(null)

    useEffect(()=>{
        loadInfo() 
    },[])

    async function loadInfo(city='London'){
        try{
            const request = await fetch(`${WEATHERAPI_URL}&key=${WEATHERAPI_KEY}&q=${city}`)
            const json = await request.json()
            setTimeout(()=>{
                setWeather(json)
            },2000)

            console.log(json);
            

        }catch(error) {
        console.error('erreur lors de la requete',error)

        }
    }


    useEffect(()=>{
        document.title = `Météo | ${weather?.location.name ?? ''}` 

    },[weather])
    function handleChange(city){
        setWeather(null)
        loadInfo(city)
    }


    return (
        <>
            <div className="container">
                <WeatherForm onchangeCity={handleChange} />
                {weather ? <WeatherInfo weather={weather} /> : <Loader/>}
            </div>
        </>
    )
} 