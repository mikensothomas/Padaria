import { HeaderBurguer } from "../../components";
import {
  Container,
  Overlay,
  Content,
  Title,
  Subtitle,
  Button
} from "./styles";
import { useNavigate } from "react-router-dom";

export function InicialPage() {
  const navigate = useNavigate();

  return (
    <>
      <HeaderBurguer />
      <Container>
        <Overlay />

        <Content>
          <Title>Padaria Delícias do Pão</Title>

          <Subtitle>
            Pães fresquinhos, bolos caseiros e doces preparados todos os dias
            para você e sua família.
          </Subtitle>

          <Button onClick={() => navigate("/home")}>Página Home</Button>
        </Content>
      </Container>
    </>
  );
}