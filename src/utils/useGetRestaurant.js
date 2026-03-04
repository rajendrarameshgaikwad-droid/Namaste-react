import { useEffect, useState } from "react";

const useGetRestaurant = (id) => {
    const [restaurant, setRestaurant] = useState(null);
    const [resMenu, setResMenu] = useState([])

    useEffect(() => {
        fetchResInfo()
    }, [])

    const fetchResInfo = async () => {
        try {
            const response = await fetch(
                `https://namastedev.com/api/v1/listRestaurantMenu/${id}`
            )
            const json = await response.json();
            const restaurantData =
                json?.data?.cards[2]?.card?.card?.info;
            const resMenu = json?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards
            setResMenu(resMenu || [])
            setRestaurant(restaurantData);
        } catch (error) {
            console.log(error);
        }
    };

    return { restaurant, resMenu }
}

export default useGetRestaurant;