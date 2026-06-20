import styled from "styled-components";

export const Container = styled.div`
  span {
    color: #ff8c05;
    width: 700px;
    font-size: 18px;
    position: absolute;
    top: 45%;
    left: 20%;
  }
  p {
    color: #363636;
    width: 700px;
    font-size: 18px;
    position: absolute;
    left: 20%;
    top: 60%;
  }
`;
export const Title = styled.h2`
  color: #61a120;
  text-align: center;
  padding: 28px;
  font-size: 25px;
  font-family: 'Poppins', sans-serif;
  font-weight: 800;
`;
export const Feature = styled.div`
  background-color: #61a120;
  width: 58px;
  height: 4px;
  margin-left: calc(50% - 29px);
  position: absolute;
  top: 101%;
`;
export const Carousel = styled.div``;
export const CarrosselItem = styled.div`
  background-image: url("${(props) => props.$imageUrl}");
  font-size: 20px;
  background-size: cover;
  background-position: center;
  height: 200px;
  width: 300px;
  border-radius: 25px;
  margin-bottom: 20px;
  margin-left: 50px;
  background-color: #ffffff;
  background-size: 50%;
  background-position-y: -3%;
  background-repeat: no-repeat;
`;
