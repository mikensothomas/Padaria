// import Background from "../../assets/pexels-kiro-wang-7133605 1.png";
// import BacgroundPadrao from "../../assets/Padrao1.png";
// import styled from "styled-components";

// export const ContainerOne = styled.div`
//   background: url("${Background}");
//   height: 357px;
//   width: 100vw;
//   background-size: cover;
//   background-position: center;

//   p {
//     color: white;
//     font-family: "Road Rage", serif;
//     font-size: 60px;
//     position: absolute;
//     top: 10%;
//     left: 80%;
//   }
// `;

// export const ContainerTwo = styled.div`
//     background: url("${BacgroundPadrao}");
//     width: 100vw;
//     min-height: calc(100vh - 357px);
//     background-repeat: no-repeat;
//     background-size: cover;
//     background-position: center;
//     background-color: #00000026;    ;
// `;
import Background from "../../assets/pexels-kiro-wang-7133605 1.png";
import BacgroundPadrao from "../../assets/Padrao1.png";
import styled from "styled-components";

export const ContainerOne = styled.div`
  background: url("${Background}");
  height: 357px;
  width: 100%;

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  position: relative;

  p {
    color: white;
    font-family: "Road Rage", serif;
    font-size: 60px;

    position: absolute;
    top: 10%;
    right: 5%;
  }

  @media (max-width: 1024px) {
    p {
      font-size: 50px;
      right: 4%;
    }
  }

  @media (max-width: 768px) {
    height: 280px;

    p {
      font-size: 40px;
      top: 15%;
      right: 5%;
    }
  }

  @media (max-width: 480px) {
    height: 220px;

    p {
      font-size: 28px;
      top: 20%;
      right: 10px;
    }
  }
`;

export const ContainerTwo = styled.div`
  background: url("${BacgroundPadrao}");

  width: 100%;
  min-height: calc(100vh - 357px);

  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;

  background-color: #00000026;

  @media (max-width: 768px) {
    min-height: calc(100vh - 280px);
  }

  @media (max-width: 480px) {
    min-height: calc(100vh - 220px);
  }
`;