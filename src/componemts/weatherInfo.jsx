export default function WeatherInfo({weather}){
    return (
        <>
            <div className="card-infos">
                <div className="card-name">
                    <h3>{weather?.location.name}</h3>
                </div>
                <div className="card-country">
                    <h4>{weather?.location.country}</h4>
                </div>
                <div className="card-box">
                    <div className="icon">
                        <img src={`http:${weather?.current.condition.icon}`} alt={weather?.current.condition.text} />
                    </div>
                    <div className="card-temp">
                        <h5>Temperatyre (C°) </h5>
                        <p>{weather?.current.condition.text}</p>
                        <span>{weather?.current.temp_c}°C</span>
                    </div>
                </div>
                <div className="card_map">
                    <iframe
                        src={`https://maps.google.com/maps?q=${weather?.location.lat},${weather?.location.lon}&z=10&output=embed`}
                        width="600"
                        height="450"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade">
                    </iframe>
                </div>
            </div>

        </>
    )
} 