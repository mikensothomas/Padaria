import styled from "styled-components";
import Bacground from "../../assets/background1.png";
import Bacground2 from "../../assets/Padrao1.png";

export const Container = styled.div`
  display: flex;
  color: white;
`;
export const LesftContainer = styled.div`
  background: url("${Bacground}");
  width: 100vw;
  height: 100vh;
  max-width: 50%;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 445px;
    height: 409px;
  }
`;
export const RightContainer = styled.div`
  background: url("${Bacground2}");
  width: 100vw;
  height: 100vh;
  max-width: 50%;
  background-color: #1e1e1e;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  span {
    color: #cf4a55;
    height: 20px;
    font-size: 15px;
  }
`;
export const Title = styled.div`
  color: #9758a6;
  font-family: "Road Rage", serif;
  font-size: 25px;
`;
export const ContainerForm = styled.div`
  form {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  input {
    height: 40px;
    width: 350px;
    border-radius: 5px;
  }

  label {
    font-size: 17px;
    font-weight: bolder;
    color: #ffffff;
  }

  input {
    padding-left: 10px;
  }

  input:focus::placeholder {
    color: #ccc;
    outline: none;
    border-color: #9758a6;
    box-shadow: 0 0 5px rgba(151, 88, 166, 0.5);
  }

  input:focus {
    outline: none;
  }
`;
export const LinkP = styled.div`
  margin-top: 25px;
  font-size: 18px;
  font-weight: bolder;

  a {
    color: white;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
`;
