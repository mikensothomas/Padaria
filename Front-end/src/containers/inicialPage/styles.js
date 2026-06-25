import styled from "styled-components";
import breadImage from "../../assets/breadImage.png"

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;

  background-image: url("${breadImage}");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;

  background: rgba(0, 0, 0, 0.55);
`;

export const Content = styled.div`
  position: relative;
  z-index: 1;

  max-width: 700px;
  padding: 20px;

  text-align: center;
  color: white;
`;

export const Title = styled.h1`
  font-size: 4rem;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 2.8rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;

export const Subtitle = styled.p`
  font-size: 1.3rem;
  line-height: 1.8;
  margin-bottom: 30px;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;

export const Button = styled.button`
  border: none;
  cursor: pointer;

  padding: 15px 35px;

  font-size: 1rem;
  font-weight: bold;

  border-radius: 8px;

  background: #9758a6;
  color: white;

  transition: 0.3s;

  &:hover {
    background: #9758a6;
    transform: scale(1.05);
  }
`;