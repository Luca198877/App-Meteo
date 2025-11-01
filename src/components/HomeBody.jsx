import React, {useState,useEffect, use} from "react";
import instance from "../api";
import Section from "./section.jsx";
import {useDispatch, useSelector} from 'react-redux';
import {fetchData} from '../redux/reducers/api.reducer.jsx';

const HomeBody = () => {
   
   const {api,loading,error,rate_limit} = useSelector((state) => state);
   console.log('=== DEBUG ===');
   console.log('api:', api);
   console.log('loading:', loading);
   console.log('error:', error);
   
   console.log(api)
   const dispatch = useDispatch();

      const [weatherData, setWeatherData] = useState(false);

   useEffect(() => {
    dispatch(fetchData('current', {city:'Rome'}))// esempio di come passare parametri alla chiamata API
        // current è la rotta per i dati attuali
   }, [dispatch]);

   // Quando i dati arrivano, imposta weatherData su true
   useEffect(() => {
     if (api?.data?.data?.[0] && !loading) {
       setWeatherData(true);
     }
   }, [api, loading]);
  /* useEffect(() => {
    async function fetchWeatherData() {
        try {
            const response = await instance.get('/current', {
                params: {
                    city: 'Milan',      // o la città che preferisci
                    country: 'IT',
                    lang: 'it',
                    units: 'M'          // Metrico (Celsius)
                }
            });
            console.log(response.data);
            setForecastData(response.data.data ? response.data.data[0] : response.data);
        } catch (error) {
            console.error("Errore durante la richiesta:", error);
        }
    }
    fetchWeatherData();
}, []);
prova per vedere se funziona l'api
 */
    
  



    return(
      <>
        <div className="container bg-body-tertiary py-3 position-relative">
        <div className="container d-flex align-items-baseline justify-content-between">
          <h1>Home Body Component</h1>
          <p>
            {/* Richieste {api.rate_limit.remaining ?? '?'}/{api.rate_limit.total} */}
          </p>

        </div>
            <div className="container d-flex gap-2">
              <input type="text" className="form-control" placeholder="Search city..." />
              <button className="btn btn-primary mt-2 ">Search</button>
            </div>
        </div>
        <div className="container mt-4 mb-4 position-relative">
          {!weatherData ? (
           <span>Loading...</span>
         ) : (
           <pre className="bg-light p-3 rounded">
             {JSON.stringify(api, null, 2)}
           </pre>
         )}
  
      </div>

    </>
    )
}

export default HomeBody;