import { Link } from "react-router";
import styled from "styled-components";

export const Container = styled.div``;
export const Title = styled.h2`
  color: #9758a6;
  text-align: center;
  padding: 28px;
  font-size: 25px;
  font-family: "Poppins", sans-serif;
  font-weight: 800;
`;
export const Feature = styled.div`
  background-color: #9758a6;
  width: 58px;
  height: 4px;
  margin-left: calc(50% - 29px);
  position: absolute;
  top: 67%;
`;
export const Carousel = styled.div``;
export const CarrosselItem = styled.div`
  background-image: url("${(props) => props.$imageUrl}");
  font-size: 20px;
  background-size: cover;
  background-position: center;
  margin-left: 50px;
  height: 150px;
  width: 250px;
  border-radius: 15px;
`;
export const ButtomCategory = styled(Link)`
  color: white;
  font-weight: bolder;
  position: absolute;
  left: 70px;
  top: 80px;
  background-color: #00000080;
  height: 30px;
  width: 140px;
  border-radius: 15px;
  text-align: center;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    background-color: rosybrown;
    opacity: 0.7;
  }

  &:active {
    opacity: 0.5;
  }
`;
