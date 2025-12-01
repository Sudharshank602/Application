import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
//import Counter from './Components/Counter';
// import Register from './Components/Register';
import Main from './Components/Main';
// import Login from './Components/Login';
//import JavaScript from './Components/JavaScript';
// import Fi from './Components/Fir';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    {/* <App /> */}
    {/* <Fi /> */}
    {/* <JavaScript /> */}
    {/* <Counter /> */}
    <Main/>
    {/* <Register/> */}
    {/* <Login/> */} 
  </>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
