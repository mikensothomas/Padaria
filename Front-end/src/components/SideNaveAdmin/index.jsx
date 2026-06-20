import Logo from '../../assets/Logo 8.png'
import { navLink } from "./navLinks"
import { SignOut } from "@phosphor-icons/react/dist/ssr"
import { Container, FooterLout, NavLinkContainer, NavLink } from "./styles"
import { useNavigate, useResolvedPath } from 'react-router-dom'
import { useUser } from "../../hooks/UsersContext"

export function SideNavAdmin() {
    const { pathname } = useResolvedPath()
    const { logout } = useUser()
    const navigate = useNavigate()

    const UserLogOut = () => {
        logout()
        
        setTimeout(() => {
            navigate('/login')
        }, 1000);
    }

    return (
        <>
            <Container>
                <img src={Logo} alt="Logo 8" />

                <NavLinkContainer>
                    {navLink.map(link => (
                        <NavLink key={link.id}
                            to={link.path}
                            $isActive={pathname === link.path}
                        >
                            <span>{link.icon}</span>
                            <span>{link.label}</span>

                        </NavLink>
                    ))}
                </NavLinkContainer>
                <FooterLout>

                    <button onClick={UserLogOut} style={{ all: 'unset', cursor: 'pointer' }}>
                        <p>
                            <SignOut />
                            Sair
                        </p>
                    </button>

                </FooterLout>
            </Container>
        </>
    )
}