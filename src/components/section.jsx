import React ,{useState} from "react";


const Section = ({ city_name, app_temp, sunrise, sunset, weather }) => {
    const formatTime = (timeString) => {
        if (!timeString) return 'N/A';
        const date = new Date(timeString);
        return date.toLocaleTimeString('it-IT', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    };

    // URL dell'icona Weatherbit
    const iconUrl = weather?.icon 
        ? `https://www.weatherbit.io/static/img/icons/${weather.icon}.png`
        : null;

    return (
        <section className="container my-4">
            <div className="card shadow-sm">
                <div className="card-body">
                    <div className="text-center mb-4">
                        <h2 className="card-title">{city_name || 'Città sconosciuta'}</h2>
                        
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
                                <p className="h5 mb-0">{formatTime(sunrise)}</p>
                            </div>
                        </div>
                        
                        <div className="col-12 col-md-4 mb-3">
                            <div className="p-3 bg-light rounded">
                                <h5 className="text-muted mb-2">🌇 Tramonto</h5>
                                <p className="h5 mb-0">{formatTime(sunset)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


export default Section;