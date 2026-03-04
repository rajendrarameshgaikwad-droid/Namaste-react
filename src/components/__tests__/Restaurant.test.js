import { render, screen } from "@testing-library/react"
import Restaurant from "../Restaurant"
import RestaurantCategories from "../RestaurantCategories"
import ItemList from "../ItemList"
import { Provider } from "react-redux"
import appStore from "../../utils/appStore"
import RESMENU_MOCK from "./MockData/resMenuMock.json"
import "@testing-library/dom"

global.fetch = jest.fn(() => Promise.resolve({ json: Promise.resolve(RESMENU_MOCK) }))

it("Should render resturant componet", async () => {
    render(<Provider store={appStore}>
        <Restaurant />
        <RestaurantCategories />
    </Provider>)

    const resturantName = await screen.getByTestId("resName");
    expect(resturantName).toBeInTheDocument();

})

it("Should render resturant meun", async () => {
    render(<Provider store={appStore}>
        <Restaurant />
        <RestaurantCategories />
        <ItemList/>
    </Provider>)

    const resturantMenu = await screen.getByTestId("menueee");
    expect(resturantMenu).toBeInTheDocument();
})