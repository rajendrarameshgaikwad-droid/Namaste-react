import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useGetRestaurant from "../utils/useGetRestaurant";
import ItemList from "./ItemList";
import RestaurantCategories from "./RestaurantCategories";

const Restaurant = () => {

    const { resID } = useParams();
    const [showIndex, setShowIndex] = useState(null);

    const { restaurant, resMenu } = useGetRestaurant(resID);

    console.log(resMenu)
  

    const MENU_TYPE =
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory";

    const categories = resMenu.filter(c => c.card?.card?.["@type"] === MENU_TYPE);

    return (
        <div className="m-auto px-2 py-2">
            <div className="text-center px-2 py-2 " data-testid="resName">
                <p className="font-bold text-lg" >{restaurant?.name}</p>
                <p className="px-1 py-1 text-sm">{restaurant?.costForTwo}</p>
            </div>
            {categories.map((cards, index) => <RestaurantCategories key={cards?.card?.card?.
                title}
                title={cards?.card?.card?.title}
                menu={cards?.card?.card?.itemCards}
                cloudinaryImageId={cards?.card?.cloudinaryImageId}
                showItem={index === showIndex ? true : false}
                setShowIndex={() => setShowIndex(index)}
            />)}
        </div>
    );
};

export default Restaurant;