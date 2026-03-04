import React from 'react'
import { useEffect, useState } from "react";
import ResCardContainer from "./ResCardContainer";
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';
import { EnhancedLabel } from './ResCardContainer';

const Body = () => {

    const [resList, setList] = useState([]);
    const [filtredList, setFilterdList] = useState([])
    const [searchText, setSearchText] = useState('')
    const isOnline = useOnlineStatus()

    const LabledRestaurant = EnhancedLabel(ResCardContainer)

    const getResData = async () => {
        try {
            const response = await fetch(
                "https://namastedev.com/api/v1/listRestaurants"
            );
            const json = await response.json()

            const restaurantData =
                json.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;

            setList(restaurantData || []);
            setFilterdList(restaurantData || [])
        } catch (error) {
            console.log(error)
        }

    }

    useEffect(() => {
        getResData()
    }, [])

    if (isOnline !== true) {
        return <h1>!!Oops looks like your offline please check your internet connection  </h1>
    }

    return (
        <div >
            <div className='flex p-4 m-4 self-center'>

                <div className='search-container'>
                    <input data-testid="searchBox" type='text' value={searchText} onChange={(e) => { setSearchText(e.target.value) }} className='border p-2' />
                    <button onClick={() => {
                        const data = resList.filter((res) => res.info.name.toLowerCase().includes(searchText.toLowerCase()))
                        setFilterdList(data)
                    }} className='ml-4 px-2 py-2 bg-red-400 rounded-lg text-white'>Search</button>
                </div>
                <div className='mx-4 px-2 py-2 bg-red-400 rounded-lg text-white'>
                    <button onClick={() => {
                        const result = resList.filter((res) => res?.info?.avgRating > 4.5)
                        setFilterdList(result)
                    }}>Top Reted Restaurent</button>
                </div>
            </div>
            <div className='flex flex-wrap'>
                {filtredList && filtredList.map((res) => {
                    return (
                        <Link to={`/resturant/${res.info.id}`} key={res.info.id} data-testid="restaurant-link">
                            {res.info.veg ? <LabledRestaurant resData={res} /> : <ResCardContainer resData={res} />}
                        </Link>)
                }
                )}
            </div>
        </div>
    )
}

export default Body;