import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
 
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import store from './app/store';
import persistor from './app/store';

/**
 * Main entry point for the React application
 *
 * This file serves as the entry point for the React application, rendering the `App` component into the root HTML element.
 * Key functionalities include setting up the Redux store using the `Provider` component and initializing the React Router with `BrowserRouter`.
 * Additionally, the `ToastContainer` from the 'react-toastify' library is included to display notifications.
 * The application is wrapped in `React.StrictMode` to catch potential issues during development.
 *
 * @file Main entry point for the React application
 * @see {@link App}
 * @see {@link BrowserRouter}
 * @see {@link Provider}
 * @see {@link ToastContainer}
 * @see {@link reportWebVitals}
 */

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        {/* <PersistGate loading={null} persistor={persistor}> */}
          <App />
          <ToastContainer />
        {/* </PersistGate> */}
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
