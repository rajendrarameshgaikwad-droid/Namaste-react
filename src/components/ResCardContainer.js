import { useState } from "react";
import { CDN_URL } from "../utils/constants";

const ResCardContainer = ({ resData }) => {
    return (
        <div className='w-[200px] h-[300px] bg-red-200 p-4 m-4 hover:border' data-testid="resCards">
            <img src={CDN_URL + resData?.info?.cloudinaryImageId} alt='food-logo' className='rounded-lg' />
            <h3 className="font-bold py-2">{resData?.info?.name}</h3>
            <h4 className="break-words text-xs text-gray-700">{resData?.info?.cuisines?.join(",")}</h4>
            <h4 className="font-semibold my-2">{resData?.info?.avgRating}</h4>
            <h4 className="font-semibold">{resData?.info?.sla?.slaString}</h4>
        </div>
    )
}

export const EnhancedLabel = (ResCardContainer) => {
    return (props) => {
        return (<div className="">
            <label className="absolute mx-6 py-2 px-2 bg-green-600 text-white">Veg</label>
            <ResCardContainer {...props} />
        </div>)
    }
}

export default ResCardContainer;
