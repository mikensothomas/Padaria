import { Link } from "react-router";
import styled from "styled-components";

export const Container = styled.nav`
  background-color: ${(props) => props.theme.black};
  min-height: 100vh;
  width: 260px;

  img {
    padding-top: 20px;
    padding-left: 40px;
    max-width: 160px;
    height: auto;
  }

  @media (max-width: 768px) {
    width: 220px;

    img {
      padding-left: 20px;
      max-width: 130px;
    }
  }

  @media (max-width: 480px) {
    width: 100%;
    min-height: auto;

    img {
      display: block;
      margin: 0 auto;
      padding: 20px 0;
    }
  }
`;

export const NavLinkContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-top: 60px;

  @media (max-width: 768px) {
    gap: 25px;
    padding-top: 40px;
  }

  @media (max-width: 480px) {
    gap: 15px;
    padding-top: 20px;
  }
`;

export const FooterLout = styled.footer`
  color: rgb(255, 99, 71);
  text-decoration: none;
  align-items: center;
  position: absolute;
  bottom: 20px;
  left: 20px;

  p {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
  }

  &:hover {
    opacity: 0.5;
  }

  @media (max-width: 768px) {
    left: 10px;

    p {
      gap: 10px;
      font-size: 14px;
    }
  }

  @media (max-width: 480px) {
    position: static;
    margin-top: 30px;
    padding: 20px;
    text-align: center;

    p {
      justify-content: center;
    }
  }
`;

export const NavLink = styled(Link)`
  display: flex;
  gap: 20px;
  color: white;
  text-decoration: none;
  padding: 10px 35px;
  align-items: center;
  min-height: 45px;

  background-color: ${(props) =>
    props.$isActive ? props.theme.purple : "transparent"};

  &:hover {
    background-color: ${(props) => props.theme.purple};
  }

  p {
    display: flex;
    gap: 20px;
  }

  @media (max-width: 768px) {
    padding: 10px 20px;
    gap: 15px;
    font-size: 14px;
  }

  @media (max-width: 480px) {
    justify-content: center;
    padding: 12px;
    font-size: 13px;
  }
`;