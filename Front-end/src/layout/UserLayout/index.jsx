import { Outlet } from "react-router-dom";
import {Footer} from '../../components/footer'
import { HeaderBurguer} from '../../components/header'

export function UserLayout() {
    return (
        <>
            <HeaderBurguer />
            <Outlet />
            <Footer />
        </>
    )
}