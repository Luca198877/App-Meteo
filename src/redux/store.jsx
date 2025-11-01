import { configureStore} from '@reduxjs/toolkit';
import reducer from './reducers/api.reducer.jsx';

const store = configureStore({
  reducer: {
    api: reducer, // gestisce i dati meteo
  }
});

export default store;