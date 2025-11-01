import Header from './Navehead/Header';
import Footerset from './footerset/Footerset';
import { Outlet, Link } from "react-router-dom";

import './App.css';

function App() {
  
  return (
    <>
      <Header/>
      <Outlet /> 
      <Footerset/>
    </>
  )
}

export default App
