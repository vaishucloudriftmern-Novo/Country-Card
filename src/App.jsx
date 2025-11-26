import {BrowserRouter,Routes,Route} from "react-router-dom"
import './App.css'
import CountryList from "./pages/CountryList"
import CountryDetails from "./pages/CountryDetails"
import React from "react"

function App() {
  return (
   <BrowserRouter>
     <Routes>
      <Route path='/' exact element={<CountryList/>}/>
       <Route path='/countrydetails' exact element={<CountryDetails/>}/>
      <Route path='/country/:name' element={<CountryDetails />} />
     </Routes>
     </BrowserRouter>
     );
}

export default App
