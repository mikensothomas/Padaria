import { useEffect, useState } from "react";
import { ButtomCategory, CarrosselItem, Container, Feature, Title } from "./styles";
import 'react-multi-carousel/lib/styles.css';
import Carousel from "react-multi-carousel";
import api from "../../services/index";
import { useNavigate } from "react-router";

export function CoroselCategory() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate()

  useEffect(() => {
    async function loadCategories() {
      const { data } = await api.get("/getCategory");

      setCategories(data)
    }

    loadCategories();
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
      <Title>CATEGORIAS</Title>
      <Feature></Feature>
      <Carousel
        responsive={responsive}
        infinite={true}
        partiaVisible={false}
        itemClasse="carousel-item"
      >
        {categories.map((category) => (
          <CarrosselItem key={category.id} style={{ backgroundImage: `url(${category.path})` }}>
            <ButtomCategory
              onClick={() => {
                navigate(
                  {
                    pathname: '/cardapio',
                    search: `?categoria=${category.id}`,
                  }
                )
              }}
            >{category.name}</ButtomCategory>
          </CarrosselItem>
        ))}
      </Carousel>
    </Container >
  );
}
