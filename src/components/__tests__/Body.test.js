import { fireEvent, render, screen } from "@testing-library/react"
import Body from "../Body"
import ResCardContainer from "../ResCardContainer"
import { Provider } from "react-redux"
import appStore from "../../utils/appStore"
import MOCK_RESLIST from "./MockData/resList.json"
import { BrowserRouter } from "react-router-dom"
import "@testing-library/dom"

global.fetch = jest.fn(() =>
    Promise.resolve({
        json: () => Promise.resolve(MOCK_RESLIST),
    })
);

it("Should render body component", async () => {
    render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Body />
                <ResCardContainer />
            </Provider>
        </BrowserRouter>
    );

    const allresCards = await screen.findAllByTestId("resCards");
    const links = await screen.findAllByTestId("restaurant-link");

    expect(allresCards.length).toBe(1);
    expect(links.length).toBe(9);
});

it("Should search restuarnts", async () => {
    render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Body />
                <ResCardContainer />
            </Provider>
        </BrowserRouter>
    );

    await screen.findAllByTestId("restaurant-link");

    const searchBox = screen.getByTestId("searchBox");
    expect(searchBox).toBeInTheDocument();

    fireEvent.change(searchBox, { target: { value: "pizza" } });
    expect(searchBox.value).toBe("pizza");

    const searchBtn = screen.getByRole("button", { name: /search/i });
    fireEvent.click(searchBtn);

    const cards = await screen.findAllByTestId("restaurant-link");

    expect(cards.length).toBe(1);
})

it("Should filter top rated resturants", async () => {
    render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Body />
                <ResCardContainer />
            </Provider>
        </BrowserRouter>
    );

    await screen.findAllByTestId("restaurant-link");

    const topRatedBtn = screen.getByRole("button", { name: /Top Reted Restaurent/i });
    expect(topRatedBtn).toBeInTheDocument()
    fireEvent.click(topRatedBtn);
    const cards = await screen.findAllByTestId("restaurant-link");

    expect(cards.length).toBe(3);
})