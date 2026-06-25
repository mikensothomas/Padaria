// import styled from "styled-components";

// export const ContainerButton = styled.button`
//     width: 350px;
//     height: 52px;
//     background: #9758A6;
//     border-radius: 5px;
//     margin-top: 30px;
//     border: none;
//     font-family: "Road Rage", serif;
//     color: #ffff;
//     font-size: 30px;
    
//     &:hover{
//         opacity: 0.8;
//     }

//     &:active{
//         opacity: 0.5;
//     }
// `

import styled from "styled-components";

export const ContainerButton = styled.button`
  width: 350px;
  height: 52px;

  background: #9758a6;
  border-radius: 5px;
  border: none;

  margin-top: 30px;

  font-family: "Road Rage", serif;
  color: #fff;
  font-size: 30px;

  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.5;
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 350px;
  }

  @media (max-width: 480px) {
    width: 100%;
    height: 48px;
    font-size: 24px;
  }
`;