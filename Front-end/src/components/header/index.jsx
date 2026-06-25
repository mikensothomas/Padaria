import { useNavigate } from "react-router-dom";
import { Logout, MainMenu, MenuTree, Menutwo } from "./styles.js";
import { User, ShoppingCart } from "@phosphor-icons/react";
import { useUser } from "../../hooks/UsersContext.jsx"

export function HeaderBurguer() {

    const navigate = useNavigate()
    const { logout } = useUser()

    const userLogout = () => {
        logout()

        setTimeout(() => {
            navigate('/login')
        }, 1000);
    }

    return (
        <>
            <MainMenu>
                <Menutwo>
                    <p onClick={() =>  navigate("/home")}>Home</p>
                    <span></span>
                    <p onClick={() => navigate("/cardapio")}>Cardapio</p>
                    <span></span>
                    <p onClick={() => navigate("/")}>P página</p>
                    <span></span>
                    <p onClick={() => navigate("/admin/orders")}>Orders</p>
                </Menutwo>
                <MenuTree>
                    <User size={25} />
                    <p>Olá, <span>Mikenson</span></p>
                    <Logout onClick={userLogout}>
                        <p>Sair</p>
                    </Logout>
                    <ShoppingCart size={25} />
                    <p>Pedidos</p>
                </MenuTree>
            </MainMenu>
        </>
    )
}