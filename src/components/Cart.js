import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearCart } from "../utils/cartSlice";

const Cart = () => {
    const dispatch = useDispatch()
    const cartItem = useSelector((store) => store.cart.item);
    const handleClearCart = () => {
        dispatch(clearCart())
    }
    const totalPrice = cartItem.reduce((total, item) => {
        return total + item.card.info.price / 100;
    }, 0);

    console.log(totalPrice);
    // console.log({ price })
    return (
        <div className="bg-gray-200 w-1/2 m-auto px-4 py-4 shadow-lg my-4 cursor-pointer rounded-lg">
            <div>
                {cartItem.length > 0 ? <ItemList menuList={cartItem} isChangeButtonLabel={true} /> : <h1 className="font-bold text-center">Please Add Items....!!</h1>}
            </div>
            {cartItem.length > 0 ? <div className="flex justify-between border-t-2 border-gray-400 px-2 py-2">
                <span className="font-bold">Total Bill: {totalPrice}</span>
                <button className="bg-black px-2 py-2 text-white font-semibold rounded-lg" onClick={handleClearCart}>Clear Cart</button>
            </div> : ""}
        </div>
    )
}

export default Cart;