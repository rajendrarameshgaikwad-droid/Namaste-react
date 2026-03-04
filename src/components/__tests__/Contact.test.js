import { render, screen } from "@testing-library/react"
import "@testing-library/dom"
import Contact from "../Contact"


describe("test cases for contact us page", () => {

    it("Should render conatact us component", () => {
        render(<Contact />)
        const heading = screen.getByRole("heading");

        expect(heading).toBeInTheDocument()
    })

    it("Should render button inside contact component", () => {
        render(<Contact />)

        const button = screen.getByRole('button');

        expect(button).toBeInTheDocument()
    })

    it('should render inputboxes from conatact component', () => {
        // rendring
        render(<Contact />);

        // quering
        const inputBoxes = screen.getAllByRole('textbox');

        // assertion
        expect(inputBoxes.length).toBe(2);
    })
})

