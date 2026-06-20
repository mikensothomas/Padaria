import styled from "styled-components";

export const Container = styled.div`
  background-color: #f0f0f0;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const ContainerForm = styled.div`
  background-color: #363636;
  width: 447px;
  height: 600px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 14px;

  form {
    display: flex;
    flex-direction: column;
    gap: 10px;

    input {
      width: 320px;
      height: 40px;
      border-radius: 5px;
      border: none;
    }

    label {
      font-size: 20px;
      font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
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

    input:focus {
      outline: none;
    }

    span {
      color: #cf4a55;
      height: 20px;
    }
  }
`;

export const InputGrup = styled.div`
  div {
    display: flex;
    gap: 10px;
    input {
      height: 15px;
      width: 15px;
      cursor: pointer;
    }

    label {
      height: 30px;
    }
  }
`;
