import axios from 'axios';

const instance = axios.create({
    baseURL: import.meta.env.VITE_WEATHERBIT_API_URL, // es: 'https://api.weatherbit.io/v2.0'
    headers: {
        'Content-Type': 'application/json',
    },
    params: {
        // La chiave API va nei parametri di query, non negli headers
        key: import.meta.env.VITE_WEATHERBIT_API_KEY,
    }
});

export default instance;
