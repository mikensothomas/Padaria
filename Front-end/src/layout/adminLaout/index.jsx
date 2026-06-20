import { Navigate, Outlet } from "react-router";
import { SideNavAdmin } from "../../components/SideNaveAdmin";
import { Container } from "./styles";
import { Footer } from "../../components";

export function AdminLayout() {
    const { admin: isAdimin } = JSON.parse(
        localStorage.getItem("Usuario:userData")
    )

    return isAdimin ?
        (
            <>
                <Container>
                    <SideNavAdmin />
                    <main>
                        <section>
                            <Outlet />
                        </section>
                    </main>
                </Container>
                <Footer/>
            </>
        ) : (
            <Navigate to="/login" />
        )
}