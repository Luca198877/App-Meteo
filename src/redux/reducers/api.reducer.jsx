import { createSlice } from "@reduxjs/toolkit";
import instance from "../../api";

const initialState = {
    query: {
        city: '',
        type: 'current',
    },
    loading: true,
    error: {
        status: false,
        message: ''
    },
    current: null,// dati meteo attuali
     rate_limit: {
        remaining: null,
        total: 50,
    }, 
};

  const apiSlice = createSlice({
    name: 'api',
    initialState,
    reducers: {
        startLoading:(state) =>{
            state.loading = true;
            state.current = null;
        },// solo state come parametro perchè non ha bisogno di dati esterni
        stopLoading:(state) =>{
            state.loading = false;
        },// solo state come parametro perchè non ha bisogno di dati esterni
        saveData:(state, action) =>{
            state.current = action.payload;
        },
        saveQuery: (state, action) => {
            state.query = { ...action.payload };
        },
        catchError:(state, action) =>{
            state.error.status = true;
            state.loading = false;
            state.error.message = action.payload;
            state.current = null;
        },
        cleanError:(state) =>{
            state.error.status = false;
            state.error.message = '';
        },// solo state come parametro perchè non ha bisogno di dati esterni
         checkRateLimit:(state, action) => {
            state.rate_limit.remaining = action.payload.remaining;
            state.rate_limit.total= action.payload.total;
        } 
    }
  })  

  //il payload si usa ogni volta che il reducer deve ricevere dei dati esterni
  // quando vogliamo aggiornare lo stato sulla base di un dato variabile esterno

  const {startLoading, stopLoading, saveData, saveQuery,catchError,cleanError,checkRateLimit} = apiSlice.actions;

  const {reducer} = apiSlice;

  export {catchError, cleanError, saveQuery};

  /* export const fetchData = (path,params) => async(dispatch) => { // path è la rotta dell'API, params sono i parametri di query
      //console.log("Chiamata fetchData", new Date());
    dispatch(startLoading());
    dispatch(cleanError());
// questa API ha bisogno di parametri di query per funzionare, almeno 1
    try {
        const response = await instance.get(path, {params});
        //console.log(response)
        
        dispatch(saveData(response.data));
        const remaining = response.headers['x-ratelimit-remaining'];
        console.log(remaining) 
         dispatch(checkRateLimit({
            remaining: response.headers['x-ratelimit-remaining'],
            total: response.headers['x-ratelimit-limit']
        })); 

    } catch (error) {
        dispatch(catchError(error.message));
  }
    dispatch(stopLoading());
}
 */

export const fetchData = (path, params) => async(dispatch) => {
    dispatch(startLoading());
    dispatch(cleanError());

    try {
        const response = await instance.get(path, {params});
        
        // Salva i dati meteo
        dispatch(saveData(response.data));
        
        // Prova a leggere gli header del rate limit
        const remaining = response.headers['x-ratelimit-remaining'];
        const limit = response.headers['x-ratelimit-limit'];
        
        // Dispatch SOLO se gli header sono disponibili (non bloccati da CORS)
        if (remaining !== undefined && limit !== undefined) {
            dispatch(checkRateLimit({
                remaining: Number(remaining),
                total: Number(limit)
            }));
        } else {
            // Gli header sono bloccati da CORS, nessun problema
            console.warn('⚠️ Rate limit headers non disponibili (CORS)');
        }

    } catch (error) {
        dispatch(catchError(error.message));
    }
    
    dispatch(stopLoading());
}

export default reducer;