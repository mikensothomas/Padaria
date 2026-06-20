import styled from "styled-components";
import background1 from "../../assets/background1.png"
import Padrao1 from "../../assets/Padrao1.png"

export const ContainerOne = styled.div`
   background: url("${Padrao1}");
   min-height: 100vh;
`
export const Bacground = styled.div`
   background: url("${background1}");
   width: 100vw;
   height: 20vh;
   text-align: center;

   img {
      width: 120px;
      height: 150px;
      margin-top: 10px;
   }
`
export const Container = styled.div`
   color: #61A120;
   display: flex;
   justify-content: center;
   margin-top: 20px;
   font-size: 30px;
   font-weight: bolder;

   &::after {
      content: '';
      background-color: #9758A6;
      width: 70px;
      height: 4px;
      position: absolute;
      top: 35%;
   }
`

export const Content = styled.div`
   display: flex;
   gap: 40px;
   margin: 0 20px 0 170px;
`