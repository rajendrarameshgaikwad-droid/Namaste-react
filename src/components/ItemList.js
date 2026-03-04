import { useDispatch } from "react-redux"
import { CDN_URL } from "../utils/constants"
import { addItems, removeItem } from "../utils/cartSlice"
const ItemList = ({ menuList, isChangeButtonLabel }) => {
    console.log({ menuList })
    const dispatch = useDispatch()

    const handleAddTocart = (item) => {
        dispatch(addItems(item))
    }

    const handleRemoveFromCart = (item) => {
        dispatch(removeItem(item))
    }

    return (
        <div>
            <div >
                {menuList?.map((menu, index) => {
                    return (
                        <div key={index} className="border-b-2 border-gray-400 px-2 py-2 flex justify-between" data-testid="menuItems" >
                            <div className="px-2 py-2 mx-2 my-2 w-full">
                                <span>{menu?.card?.info?.name}- ₹{menu?.card?.info?.price / 100}</span>
                                <span className="line-clamp-1">{menu?.card?.info?.description}</span>

                            </div>
                            <div>
                                {isChangeButtonLabel ? <button className="absolute bg-black px-1 py-1 ml-8 mt-1 rounded-lg text-white" onClick={() => handleRemoveFromCart(menu)}> - remove </button>
                                    : <button className="absolute bg-black px-1 py-1 ml-8 mt-1 rounded-lg text-white" onClick={() => handleAddTocart(menu)}>Add + </button>}
                                <img className=" w-40" src={CDN_URL + menu?.card?.info?.imageId} />


                            </div>

                        </div>
                    )
                })}
            </div>
            <div>
            </div>

        </div>
    )
}

export default ItemList;