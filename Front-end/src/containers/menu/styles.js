// import styled from "styled-components";
// import ImageBackground from "../../assets/pexels-valeria-boltneva-1639562 1.svg";
// import BacgroundPadrao from "../../assets/Padrao1.png";
// import { Link } from "react-router";

// export const Container = styled.div`
//   width: 100%;
//   height: 340px;
//   background: url("${ImageBackground}") no-repeat center/cover;
//   h1 {
//     position: absolute;
//     left: 70%;
//     top: 20%;
//     color: white;
//     font-size: 35px;
//     font-family: "Road Rage", serif;

//     p {
//       font-size: 25px;
//     }
//   }
// `;
// export const MenuProduct = styled.div`
//   background: url("${BacgroundPadrao}");
//   background-size: 600px;
//   background-color: #00000026;
//   min-height: 100vh;
//   min-width: 100vw;
// `;
// export const CategoriesMenu = styled.div`
//   display: flex;
//   justify-content: center;
//   gap: 25px;
// `;

// export const Products = styled.div`
//   background-image: url("${(props) => props.$imageUrl}");
//   display: grid;
//   grid-template-columns: repeat(4, 1fr);
//   gap: 10px;
//   padding: 20px;

//   div {
//     font-size: 20px;
//     background-size: cover;
//     background-position: center;
//     height: 200px;
//     width: 300px;
//     border-radius: 25px;
//     margin-bottom: 20px;
//     margin-left: 50px;
//     background-color: #ffffff;
//     background-size: 50%;
//     background-position-y: -3%;
//     background-repeat: no-repeat;
//   }

//   span {
//     color: #ff8c05;
//     font-size: 20px;
//     display: block;
//     margin-top: 90px;
//     margin-left: 20px;
//   }
//   p {
//     margin-left: 20px;
//     margin-top: 10px;
//   }
// `;

// export const ButtonVectore = styled.button`
//   background-color: #9758a6;
//   padding: 1%;
//   width: 257px;
//   height: 30px;
//   border-radius: 5px;
//   margin-top: 15px;
//   margin-left: 20px;
//   cursor: pointer;
//   border: none;

//   &:hover {
//     opacity: 0.9;
//   }

//   &:active {
//     opacity: 0.5;
//   }
// `;

// export const CategoriesButtom = styled(Link)`
//   text-decoration: none;
//   cursor: pointer;
//   background: none;
//   color: ${ (props) => props.$isCategoryActive ? '#9758a6': '#696969'};
//   font-size: 24px;
//   font-weight: 500;
//   padding-bottom: 5px;
//   line-height: 16px;
//   margin-top: 10px;
//   border: none;
//   border-bottom: ${ (props) => props.$isCategoryActive && '3px solid #9758a6'};
// `

import styled from "styled-components";
import ImageBackground from "../../assets/pexels-valeria-boltneva-1639562 1.svg";
import BacgroundPadrao from "../../assets/Padrao1.png";
import { Link } from "react-router-dom";

export const Container = styled.div`
  width: 100%;
  height: 340px;

  background: url("${ImageBackground}") no-repeat center/cover;

  position: relative;

  h1 {
    position: absolute;
    right: 5%;
    top: 20%;

    color: white;
    font-size: 35px;
    font-family: "Road Rage", serif;

    p {
      font-size: 25px;
    }
  }

  @media (max-width: 768px) {
    height: 260px;

    h1 {
      right: 20px;
      font-size: 28px;

      p {
        font-size: 20px;
      }
    }
  }

  @media (max-width: 480px) {
    height: 220px;

    h1 {
      right: 10px;
      top: 25%;
      font-size: 22px;

      p {
        font-size: 16px;
      }
    }
  }
`;

export const MenuProduct = styled.div`
  background: url("${BacgroundPadrao}");
  background-size: 600px;
  background-color: #00000026;

  min-height: 100vh;
  width: 100%;

  overflow-x: hidden;
`;

export const CategoriesMenu = styled.div`
  display: flex;
  justify-content: center;
  gap: 25px;
  flex-wrap: wrap;

  padding: 15px;

  @media (max-width: 480px) {
    gap: 15px;
  }
`;

export const Products = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);

  gap: 20px;
  padding: 20px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }

  div {
    font-size: 20px;

    width: 100%;
    max-width: 300px;
    height: 200px;

    margin: 0 auto 20px;

    border-radius: 25px;
    background-color: #ffffff;

    background-size: 50%;
    background-position-y: -3%;
    background-repeat: no-repeat;
    background-position: center top;
  }

  span {
    color: #ff8c05;
    font-size: 20px;

    display: block;

    margin-top: 90px;
    margin-left: 20px;
  }

  p {
    margin-left: 20px;
    margin-top: 10px;
  }
`;

export const ButtonVectore = styled.button`
  background-color: #9758a6;

  width: 257px;
  height: 35px;

  border-radius: 5px;
  border: none;

  margin-top: 15px;
  margin-left: 20px;

  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }

  &:active {
    opacity: 0.5;
  }

  @media (max-width: 480px) {
    width: calc(100% - 40px);
  }
`;

export const CategoriesButtom = styled(Link)`
  text-decoration: none;
  cursor: pointer;

  background: none;
  border: none;

  color: ${(props) =>
    props.$isCategoryActive ? "#9758a6" : "#696969"};

  font-size: 24px;
  font-weight: 500;

  padding-bottom: 5px;
  line-height: 16px;
  margin-top: 10px;

  border-bottom: ${(props) =>
    props.$isCategoryActive ? "3px solid #9758a6" : "none"};

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;