import React  from "react";
import FormattaData from "./formattaData.jsx";


const Section = ({ city_name,datetime,  app_max_temp,min_temp,  weather, }) => {


    // URL dell'icona Weatherbit
    const iconUrl = weather?.icon 
        ? `https://www.weatherbit.io/static/img/icons/${weather.icon}.png`
        : null;

    return (
        <section className="container mt-1 position-relative" style={{paddingBottom: "100px"}} >
            <div className="card shadow-sm">
                <div className="card-body">
                    <div className="text-center mb-4">
                        <h2 className="card-title">{city_name || 'Città sconosciuta'}</h2>
                        <h3>{FormattaData(datetime)}</h3>
                        {/* Icona meteo */}
                        {/* {iconUrl && (
                            <div className="my-3">
                                <img 
                                    src={iconUrl} 
                                    alt={weather.description || 'Weather icon'} 
                                    style={{ width: '100px', height: '100px' }}
                                />
                                <p className="text-muted mt-2">{weather.description}</p>
                            </div>
                        )} */}
                    </div>
                    
                    <div className="row text-center">
                        { <div className="col-12 col-md-4 mb-3">
                           {iconUrl && (
                            <div className="p-3 bg-light rounded">
                                <img 
                                    src={iconUrl} 
                                    alt={weather.description || 'Weather icon'} 
                                    style={{ width: '60px', height: '60px' }}
                                />
                                <p className="text-muted mb-0">{weather.description}</p>
                            </div>
                        )}
                        </div> }
                        
                        <div className="col-12 col-md-4 mb-3">
                            <div className="p-3 bg-light rounded">
                                <h5 className="text-muted mb-2">🌅 Temperatura Massima</h5>
                                <p className="h5 mb-0">{app_max_temp ? `${app_max_temp}°C` : 'N/A'}</p>
                            </div>
                        </div>
                        
                        <div className="col-12 col-md-4 mb-3">
                            <div className="p-3 bg-light rounded">
                                <h5 className="text-muted mb-2">🌇 Temperatura Minima</h5>
                                <p className="h5 mb-0">{min_temp ? `${min_temp}°C` : 'N/A'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


export default Section;