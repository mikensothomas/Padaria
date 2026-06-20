import styled from "styled-components";
import BacgroundLogin from "../../assets/background1.png";
import BacgroundPadrao from "../../assets/Padrao1.png";

export const Container = styled.div`
  display: flex;
  width: 100vw;
  height: 100vh;
`;
export const LestContainer = styled.div`
  background: url("${BacgroundLogin}");
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  max-width: 50%;

  img {
    width: 445px;
    height: 409px;
  }
`;
export const RigthContainer = styled.div`
  background: url("${BacgroundPadrao}");
  width: 100vw;
  max-width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #1e1e1e;
  color: #ffffff;
  gap: 29px;

  form {
    line-height: 30px;
  }
  p {
    font-family: "Road Rage", serif;
    font-size: 25px;
  }
  a {
    color: #ffff;
  }

  input::placeholder {
    color: #aaa;
    font-size: 14px;
    font-style: italic;
    opacity: 1;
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

  input:focus{
    outline: none;
  }

  span {
    color: #cf4a55;
    height: 20px;
  }
`;
export const Title = styled.div`
  text-align: center;
  span {
    color: #9758a6;
  }
`;

export const ContainerP = styled.div`
  p {
    font-family: "Road Rage", serif;
    font-size: 20px;
  }
`;
export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;

  input {
    width: 22.6vw;
    height: 5vh;
    border: none;
    border-radius: 3px;
  }

  label {
    font-size: larger;
  }
`;
