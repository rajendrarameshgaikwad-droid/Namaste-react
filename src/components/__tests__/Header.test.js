import { fireEvent, render, screen } from "@testing-library/react"
import Header from "../Header"
import { Provider } from "react-redux"
import appStore from "../../utils/appStore"
import { BrowserRouter } from "react-router-dom"
import "@testing-library/dom"

it("Should render header component", () => {
    render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Header />
            </Provider>
        </BrowserRouter>
    )

    const loginBtn = screen.getByRole("button", { name: "login" });

    expect(loginBtn).toBeInTheDocument();

    fireEvent.click(loginBtn);

    const logoutBtn = screen.getByRole("button", { name: "logout" });

    expect(logoutBtn).toBeInTheDocument();

})

it("Should render cart link", () => {
    render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Header />
            </Provider>
        </BrowserRouter>
    )

    const cart = screen.getByText(/Cart/);
    expect(cart).toBeInTheDocument();
})