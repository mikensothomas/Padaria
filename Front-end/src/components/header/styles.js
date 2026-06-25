import { Link } from "react-router-dom";
import styled from "styled-components";

export const MainMenu = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  height: 50px;
  padding: 0 20px;

  background-color: ${(props) => props.theme.mainBlack};
  color: white;

  @media (max-width: 1024px) {
    gap: 20px;
    padding: 0 15px;
  }

  @media (max-width: 768px) {
    height: auto;
    flex-direction: column;
    padding: 15px;
    gap: 15px;
  }
`;

export const Menutwo = styled.div`
  display: flex;
  gap: 10px;
  color: white;
  margin-left: 70px;
  cursor: pointer;

  span {
    height: 20px;
    width: 2px;
    background-color: #625e5e;
  }

  @media (max-width: 1024px) {
    margin-left: 0;
  }

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  }

  @media (max-width: 480px) {
    gap: 8px;
    font-size: 14px;

    span {
      display: none;
    }
  }
`;

export const MenuTree = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;

  span {
    color: ${(props) => props.theme.purple};
  }

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    gap: 6px;
  }
`;

export const Logout = styled(Link)`
  position: absolute;
  top: 15px;
  right: 270px;

  color: red;
  text-decoration: none;

  @media (max-width: 1024px) {
    right: 100px;
  }

  @media (max-width: 768px) {
    position: static;
  }
`;