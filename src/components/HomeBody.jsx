import React, {useState, useEffect} from "react";
import instance from "../api";
import Section from "./section.jsx";
import {useDispatch, useSelector} from 'react-redux';
import {fetchData} from '../redux/reducers/api.reducer.jsx';


const HomeBody = () => {
   
   const {current, loading, error, rate_limit} = useSelector((state) => state.api);
   const [weatherData, setWeatherData] = useState(false);
   
   console.log('=== DEBUG ===');
   console.log('current:', current);
   console.log('loading:', loading);
   console.log('error:', error);
   
   const dispatch = useDispatch();

   useEffect(() => {
    dispatch(fetchData('current', {city:'Rome'}));
   }, [dispatch]);

   useEffect(() => {
     if (current?.data?.[0] && !loading) {
       console.log('✅ Setting weatherData to true');
       setWeatherData(true);
     }
   }, [current, loading]);

    return(
      <>
        <div className="container bg-body-tertiary py-3 position-relative rounded">
          <div className="container d-flex align-items-baseline justify-content-between">
            <h1>Home Body Component</h1>
            <p>
              Richieste {rate_limit?.remaining ?? '?'}/{rate_limit?.total ?? '?'}
            </p>
          </div>
          <div className="container d-flex gap-2">
            <input type="text" className="form-control" placeholder="Search city..."/>
            <button className="btn btn-primary mt-2">Search</button>
          </div>
        </div>

        <div className="container mt-5 mb-5">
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
        </div>
      </>
    )
}

export default HomeBody;
