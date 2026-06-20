import Background from "../../assets/pexels-kiro-wang-7133605 1.png";
import BacgroundPadrao from "../../assets/Padrao1.png";
import styled from "styled-components";

export const ContainerOne = styled.div`
  background: url("${Background}");
  height: 357px;
  width: 100vw;
  background-size: cover;
  background-position: center;

  p {
    color: white;
    font-family: "Road Rage", serif;
    font-size: 60px;
    position: absolute;
    top: 10%;
    left: 80%;
  }
`;

export const ContainerTwo = styled.div`
    background: url("${BacgroundPadrao}");
    width: 100vw;
    min-height: calc(100vh - 357px);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    background-color: #00000026;    ;
`;
