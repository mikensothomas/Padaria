import { Link } from "react-router";
import styled from "styled-components";

export const Container = styled.nav`
  img {
    padding-top: 20px;
    padding-left: 40px;
  }

  background-color: ${(props) => props.theme.black};
`;

export const NavLinkContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-top: 60px;
`;
export const FooterLout = styled.footer`
  color: rgb(255, 99, 71);
  text-decoration: none;
  align-items: center;
  position: absolute;
  top: 90%;
  left: 3%;

  p {
    display: flex;
    gap: 20px;
  }

  &:hover {
    opacity: 0.5;
    height: 30px;
  }
`;

export const NavLink = styled(Link)`
  display: flex;
  gap: 20px;
  color: white;
  text-decoration: none;
  padding: 2px 35px;
  align-items: center;
  height: 30px;
  background-color: ${(props) =>
    props.$isActive ? props.theme.purple : "transparente"};

  &:hover {
    background-color: ${(props) => props.theme.purple};
  }

  p {
    display: flex;
    gap: 20px;
  }
`;
