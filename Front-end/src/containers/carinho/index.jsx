import { Bacground, Container, ContainerOne, Content } from "./styles";
import Logo2 from '../../assets/Logo 2.png'
import { HeaderBurguer } from "../../components/header";
import { CartItens, CartResume } from "../../components";

export function Cart() {
    return (
        <ContainerOne>
            <HeaderBurguer />
            <Bacground>
                <img src={Logo2} alt="Image" />
            </Bacground>
            <Container>
                <p>Checkout - Pedido</p>
            </Container>
            <Content>
                <CartItens></CartItens>
                <CartResume></CartResume>
            </Content>
        </ContainerOne>
    )
}