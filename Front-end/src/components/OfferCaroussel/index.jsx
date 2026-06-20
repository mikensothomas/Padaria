import { useEffect, useState } from "react";
import { CarrosselItem, Container, Feature, Title } from "./styles";
import 'react-multi-carousel/lib/styles.css';
import Carousel from "react-multi-carousel";
import api from "../../services/index";
import { formatNumber } from '../../utils/formatMoney.js'
import { ButtonVectores } from "../../components/Buttons/ButtonVetor"
import { useCart } from "../../hooks/CartContext.jsx";

export function CoroselOffer() {
  const [offers, setOffers] = useState([]);
  const { putProductsCart } = useCart()

  useEffect(() => {
    async function loadProducts() {
      const { data } = await api.get("/getProducts");

      const onlyOffer = data.filter((product) => product.ofert)

      setOffers(onlyOffer)

    }

    loadProducts();
  }, []);
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1280 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1280, min: 690 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 690, min: 0 },
      items: 2,
    },
  };
  return (
    <Container>
      <Title>OFERTAS DO DIA</Title>
      <Feature></Feature>
      <Carousel
        responsive={responsive}
        infinite={true}
        partiaVisible={false}
        itemClasse="carousel-item"
      >
        {offers.map((offer) => (
          <CarrosselItem key={offer.id} style={{ backgroundImage: `url(${offer.path})` }}>
            <span>{offer.name}</span>
            <p>{formatNumber(offer.price)}</p>
            <ButtonVectores onClick={() => putProductsCart(offer)}></ButtonVectores>
          </CarrosselItem>
        ))}
      </Carousel>
    </Container>
  );
}
