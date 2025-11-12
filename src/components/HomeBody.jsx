import React, {useState, useEffect, useCallback} from "react";

import Section from "./section.jsx";
import {useDispatch, useSelector} from 'react-redux';
import {catchError, fetchData, saveQuery} from '../redux/reducers/api.reducer.jsx';


const HomeBody = () => {
   
   const {forecast, loading, error,query} = useSelector((state) => state.api);
   const dispatch = useDispatch(); 

   const [weatherData, setWeatherData] = useState(false);
    const [searchInput, setSearchInput] = useState(''); 
   
  //  const [query, setQuery] = useState('');
   
   

   /* const searchCity = useCallback(()=>{
      if(query.trim() === '') return;
      dispatch(fetchData('current', {city:query.trim()}));
   }) */

  const fetchCities = useCallback(() => {
    dispatch(saveQuery({
    city: 'Roma',
    type: 'daily'
  }));
    dispatch(fetchData('/forecast/daily', { city:'Roma',country:'IT' }) );
    // saveQuery({ city: 'Rome' });
  }, [dispatch]);

  const searchCity = useCallback(() => {
      if(searchInput && searchInput.length > 0 && searchInput.trim() !== ''){
      dispatch(saveQuery({ 
        city: searchInput.trim(),
        type: 'daily',
      }));
      dispatch(fetchData('/forecast/daily', { city: searchInput.trim(),country:'IT' }) );
    }
    else {
      dispatch(catchError(['Inserisci il nome di una città valida.']));
    }
   }, [dispatch, searchInput]);

   /* useEffect(() => {
    dispatch(fetchData('current', {city:'Rome'}));
   }, [dispatch]); */

   

   useEffect(() => {
    fetchCities();
   }, [fetchCities]);

   /* useEffect(() => {
     if (current?.data?.[0] && !loading) {
       console.log('✅ Setting weatherData to true');
       setWeatherData(true);
     }
   }, [current, loading]); */
   /* useEffect(() => {
   console.log('🔄 Effect - current:', current, 'loading:', loading);
   
   // ⚠️ IMPORTANTE: verifica che current.data esista E non sia vuoto
   if (current?.data && Array.isArray(current.data) && current.data.length > 0 && !loading) {
      console.log('✅ Setting weatherData to true');
      setWeatherData(true);
   } else {
      console.log('❌ Dati non ancora pronti o loading in corso');
      setWeatherData(false); // 👈 AGGIUNGI QUESTO per resettare
   }
}, [current, loading]);
 */
useEffect(() => {
  if (forecast && Array.isArray(forecast) && forecast.length > 0 && !loading) {
    setWeatherData(true);
  } else {
    setWeatherData(false);
  }
}, [forecast, loading]);


    return(
      <>
        <div className="container bg-body-tertiary py-3 position-relative rounded">
          <div className="container d-flex align-items-baseline justify-content-between">
            <h1>Come sarà il tempo oggi?</h1>
            {/* <p>
              Richieste {rate_limit?.remaining ?? '?'}/{rate_limit?.total ?? '?'}
            </p> */}
          </div>
          <div className="container d-flex gap-2">
            <input type="text" className="form-control"
             placeholder="Search city..."
             value={searchInput}
            onChange={(e)=>{
            setSearchInput(e.target.value)
            }}
            />
            <button 
            className="btn btn-primary mt-2" 
          onClick={() => {
        // console.log('🖱️ Bottone cliccato!', searchInput);
          searchCity();
          }}
  >
   Search
</button>

            
            {/* <button className="btn btn-primary mt-2" onClick={()=>searchCity()}>Search</button> */}
            
   
          </div>
           
        </div>

        {/* <div className="container mt-5 mb-5">
          {!weatherData ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading...</p>
            </div>
          ) : (
            <Section
              city_name={current.data[0].city_name}
              datetime={current.data[0].datetime}
              app_temp={current.data[0].app_temp}
              sunrise={current.data[0].sunrise}
              sunset={current.data[0].sunset}
              weather={current.data[0].weather}
            />
          )}
        </div> */}
        <div className="container mt-5 mb-5">
  {error && error.status === true ? (
    // 1. Mostra l’errore e basta!
    <div className="text-center py-5">
      <div className="alert alert-danger">
        {Array.isArray(error.message) ? error.message.join(', ') : error.message}
      </div>
    </div>
  ) : loading || !weatherData  ? (
    // 2. Se c’è loading (ma NON errore!), mostra loader
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2">Loading...</p>
    </div>
  ) : (
    // 3. Altrimenti mostra i dati meteo
    forecast.map((day, idx) => (
      <Section
        key={day.valid_date || idx}
        city_name={query.city}
        datetime={day.valid_date} // oppure day.datetime
        app_temp={day.app_max_temp}
        app_max_temp={day.app_max_temp}
        min_temp={day.min_temp}
        sunrise={day.sunrise_ts}
        sunset={day.sunset_ts}
        weather={day.weather}
      />
    ))
  )}
</div>


      </>
    )
}

export default HomeBody;
