import React from 'react'
import img from "../assets/img-1.png"
import { useEffect, useState } from "react"
import Loading from "../components/Loading"
import {Link} from "react-router-dom"

const CountryList = () => {
    const [countryDatas, setCountryDatas] = useState([])
    const [isLoading,setLoading]=useState(true)
    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all?fields=name,capital,region,flags")
            .then((res) => res.json())
            .then((data) => {
                console.log(data)
                setCountryDatas(data)
            }).finally(() => {
                setLoading(false)

            })
    }, [])
    if(isLoading){
        return<Loading/>
    }
    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Countries</h1>
            <div className="card-container grid grid-cols-4 gap-4">
                {countryDatas.map((country) => {
                    return (
                        <Link to={`/country/${country.name.common}`} key={country.name.common} className="p-4 border rounded-xl shadow-md">

                            <img className="w-full h-32 object-contain" src={country.flags.svg} alt={country.name.common} />
                            <h2 className="font-bold mt-2">{country.name.common}</h2>
                        </Link>
                    )
                })}
                
            </div>
        </div>

    )
}

export default CountryList