import { CoroselCategory } from "../../components/CategoryCorsseis";
import { CoroselOffer } from "../../components/OfferCaroussel";

import {
  ContainerOne,
  ContainerTwo,
} from "./styles";

export function Home() {
  return (
    <>
      <ContainerOne>
        <p>Bem vindo!</p>
      </ContainerOne>
      <ContainerTwo>
        <CoroselCategory></CoroselCategory>
        <CoroselOffer></CoroselOffer>
      </ContainerTwo>
    </>
  );
}
