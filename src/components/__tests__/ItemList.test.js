import { render, screen } from "@testing-library/react"
import ItemList from "../ItemList"
import { Provider } from "react-redux"
import appStore from "../../utils/appStore"
import "@testing-library/dom"

const menuList = [
    {
        "card": {
            "info": {
                "id": "item_201",
                "name": "Greek Salad",
                "category": "Salads",
                "description": "Fresh vegetables with feta cheese and olives",
                "imageId": "FOOD_CATALOG/IMAGES/CMS/2025/5/23/754c1beb-c413-4fc9-b141-d3680387b462_b553356f-7a27-477f-be6e-f6b9ec3a8bdb.jpg",
                "price": 19900,
                "defaultPrice": 19900
            }
        }
    },
    {
        "card": {
            "info": {
                "id": "item_202",
                "name": "Caesar Salad",
                "category": "Salads",
                "description": "Crispy romaine lettuce with caesar dressing and croutons",
                "imageId": "FOOD_CATALOG/IMAGES/CMS/2025/5/23/754c1beb-c413-4fc9-b141-d3680387b462_b553356f-7a27-477f-be6e-f6b9ec3a8bdb.jpg",
                "price": 21900
            }
        }
    },
    {
        "card": {
            "info": {
                "id": "item_203",
                "name": "Quinoa Power Bowl",
                "category": "Salads",
                "description": "Protein-rich quinoa with roasted vegetables and tahini",
                "imageId": "FOOD_CATALOG/IMAGES/CMS/2025/5/23/754c1beb-c413-4fc9-b141-d3680387b462_b553356f-7a27-477f-be6e-f6b9ec3a8bdb.jpg",
                "price": 24900,
                "defaultPrice": 24900
            }
        }
    }
]


it("Should render menulist component", async () => {
    render(<Provider store={appStore}>
        <ItemList menuList={menuList} />
    </Provider>)

    const menulist = await screen.getAllByTestId('menuItems');
    expect(menulist.length).toBe(3)

    //const addBtn = await screen.getByRole("button", { name: "Add +" })
    //expect(addBtn).toBeInTheDocument()
})