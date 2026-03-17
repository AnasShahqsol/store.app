import { Button, Container, Nav, Navbar as NavbarBs } from "react-bootstrap"
import { NavLink } from "react-router-dom"
import { useShoppingCart } from "../context/ShoppingCartContext"

export function Navbar() {
    const { openCart, cartQuantity } = useShoppingCart()
    return (

        <NavbarBs sticky="top" className="bg-white shadow-5m mb-3 ">
            <Container>
                <Nav className="me-auto">
                    <Nav.Link to="/" as={NavLink}>
                        Home
                    </Nav.Link>

                    <Nav.Link to="/store" as={NavLink}>
                        Store
                    </Nav.Link>

                    <Nav.Link to="/about" as={NavLink}>
                        About
                    </Nav.Link>

                </Nav>
                {cartQuantity > 0 && (
                    <Button
                    onClick={openCart}
                    style={{
                        width: "3rem", height: "3rem", position: "relative"

                    }}
                    variant="outline-primary" className="rounded-circle">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                        fill="currentColor"
                    >
                        <path d="M0 24C0 10.7 10.7 0 24 0H69.5c14.3 0 26.8 10 29.6 24.1L104 48H552c13.3 0 24 10.7 24 24 0 11.6-8.2 21.3-19.1 23.6L518.6 464H176c-11.2 0-21-7.8-23.5-18.7L64 96H24C10.7 96 0 85.3 0 72V24z" />
                    </svg>

                    <div className="rounded-circle bg-danger d-flex justify-content-center align-items-center"
                        style={{
                            color: "white", width: "1.5rem",
                            height: "1.5rem", position: "absolute", bottom: 0, right: 0,
                            transform: "translate(25%, 25%)"

                        }}>
                        {cartQuantity}
                    </div>
                </Button>
                )}
            </Container>
        </NavbarBs>

    )
}