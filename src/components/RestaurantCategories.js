import ItemList from "./ItemList"

const RestaurantCategories = ({ title, menu, cloudinaryImageId, showItem, setShowIndex }) => {
    const handleAccordian = () => {
        setShowIndex()
    }

    return (
        <div className="bg-gray-200 w-1/2 m-auto px-4 py-4 shadow-lg my-4 cursor-pointer rounded-lg" onClick={handleAccordian} data-testid="menuCard">
            <div className="flex justify-between">
                <span className="font-bold text-md">{title} ({menu?.length})</span>
                <span>{showItem ? "⬇️" : "⬆️"}</span>
            </div>
            <div data-testid="menueee">
                {showItem && <ItemList menuList={menu} imgID={cloudinaryImageId} isChangeButtonLabel={false}/>}
            </div>
        </div>
    )
}

export default RestaurantCategories