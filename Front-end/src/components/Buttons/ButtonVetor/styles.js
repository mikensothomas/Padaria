import styled from "styled-components";

export const ButtonVector = styled.button`
  background-color: #9758a6;

  width: 200px;
  height: 30px;

  border-radius: 5px;
  border: none;

  margin-top: 160px;
  margin-left: 20px;

  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }

  &:active {
    opacity: 0.5;
  }

  @media (max-width: 768px) {
    width: 180px;
    margin-top: 140px;
  }

  @media (max-width: 480px) {
    width: calc(100% - 40px);
    max-width: 250px;

    margin-left: 20px;
    margin-top: 120px;

    font-size: 14px;
  }
`;