import { useState } from "react"

export default function WeatherForm({onchangeCity}){

    const [city, setCity] = useState('')

    function onchange(e){
        const value = e.target.value

        if (value !== ''){
            setCity(value)
        }
    }

    function handleSubmit(e){
        e.preventDefault()
        onchangeCity(city)
    }
    return <form onSubmit={handleSubmit}>
        <input type="text" onChange={onchange} />
        <button onClick={handleSubmit}  type="submit">Recherche</button>
    </form>
} 