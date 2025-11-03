import React ,{useState} from "react";
import FormattaData from "./formattaData.jsx";


const Section = ({ city_name,datetime, app_temp, sunrise, sunset, weather }) => {


    // URL dell'icona Weatherbit
    const iconUrl = weather?.icon 
        ? `https://www.weatherbit.io/static/img/icons/${weather.icon}.png`
        : null;

    return (
        <section className="container my-4 position-relative " style={{paddingBottom: "100px"}} >
            <div className="card shadow-sm">
                <div className="card-body">
                    <div className="text-center mb-4">
                        <h2 className="card-title">{city_name || 'Città sconosciuta'}</h2>
                        <h3>{FormattaData(datetime)}</h3>
                        {/* Icona meteo */}
                        {iconUrl && (
                            <div className="my-3">
                                <img 
                                    src={iconUrl} 
                                    alt={weather.description || 'Weather icon'} 
                                    style={{ width: '100px', height: '100px' }}
                                />
                                <p className="text-muted mt-2">{weather.description}</p>
                            </div>
                        )}
                    </div>
                    
                    <div className="row text-center">
                        <div className="col-12 col-md-4 mb-3">
                            <div className="p-3 bg-light rounded">
                                <h5 className="text-muted mb-2">Temperatura</h5>
                                <p className="h3 mb-0">{app_temp ? `${app_temp}°C` : 'N/A'}</p>
                            </div>
                        </div>
                        
                        <div className="col-12 col-md-4 mb-3">
                            <div className="p-3 bg-light rounded">
                                <h5 className="text-muted mb-2">🌅 Alba</h5>
                                <p className="h5 mb-0">{FormattaData (sunrise)}</p>
                            </div>
                        </div>
                        
                        <div className="col-12 col-md-4 mb-3">
                            <div className="p-3 bg-light rounded">
                                <h5 className="text-muted mb-2">🌇 Tramonto</h5>
                                <p className="h5 mb-0">{FormattaData(sunset)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


export default Section;