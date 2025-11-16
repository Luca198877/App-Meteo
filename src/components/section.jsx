import React,{useState}  from "react";
import FormattaData from "./formattaData.jsx";



const Section = ({ city_name, datetime, app_max_temp, min_temp, weather }) => {
    // URL dell'icona Weatherbit
    const iconUrl = weather?.icon
        ? `https://www.weatherbit.io/static/img/icons/${weather.icon}.png`
        : null;

    const [hover, setHover] = useState(false);

    return (
        <section className="container mt-1 position-relative" style={{paddingBottom: "30px"}}>
            <div className="card shadow-sm">
                <div className="card-body rounded-3" style={{
                    background: hover ? '#0871daea' : '#f8f9fa',
                }}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                >
                    {/* Inline layout: tutti in linea */}
                    <div className="d-flex flex-column gap-2 flex-md-row align-items-center justify-content-between" style={{flexWrap: "wrap"}}>
                        {/* Nome città */}
                        <div className="px-2 fw-bold text-center bg-light rounded-3" style={{ minWidth: "120px" }}>
                            {city_name || 'Città sconosciuta'}
                        </div>
                        {/* Giorno e data */}
                        <div className="px-2 bg-light rounded-3 text-center" style={{ minWidth: "180px" }}>
                            {FormattaData(datetime)}
                        </div>
                        {/* Icona + descrizione */}
                        <div className="d-flex flex-column align-items-center px-2 bg-light rounded-3" style={{ minWidth: "100px" }}>
                            {iconUrl && (
                                <img
                                    src={iconUrl}
                                    alt={weather.description || 'Weather icon'}
                                    style={{ width: '40px', height: '40px' }}
                                />
                            )}
                            <span className="text-muted" style={{ fontSize: "13px" }}>
                                {weather?.description || "—"}
                            </span>
                        </div>
                        {/* Temperatura Massima */}
                        <div className="px-2 d-flex flex-column align-items-center bg-light rounded-3" style={{ minWidth: "110px" }}>
                            <span className="text-muted" style={{ fontSize: "13px" }}> Max</span>
                            <span className="h5 mb-0">{app_max_temp ? `${app_max_temp}°C` : 'N/A'}</span>
                        </div>
                        {/* Temperatura Minima */}
                        <div className="px-2 d-flex flex-column align-items-center bg-light rounded-3" style={{ minWidth: "110px" }}>
                            <span className="text-muted" style={{ fontSize: "13px" }}> Min</span> 
                            <span className="h5 mb-0">{min_temp ? `${min_temp}°C` : 'N/A'}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};





export default Section;