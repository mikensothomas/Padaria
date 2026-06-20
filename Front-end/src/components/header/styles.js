import { Link } from "react-router";
import styled from "styled-components";

export const MainMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 1000px;
  height: 50px;
  background-color: ${(props) => props.theme.mainBlack};
  color: white;
`;
export const Menutwo = styled(Link)`
  display: flex;
  gap: 10px;
  text-decoration: none;
  color: white;
  margin-left: 70px;

  span {
    height: 20px;
    width: 2px;
    background-color: #625e5e;
  }
`;
export const MenuTree = styled.div`
  display: flex;
  gap: 10px;

  span {
    color: ${(props) => props.theme.purple};
  }
`;
export const Logout = styled(Link)`
  position: absolute;
  top: 30px;
  color: red;
  right: 270px;
`;
