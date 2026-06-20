import styled from "styled-components";

export const Container1 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Container = styled.div`
  background-color: #ffffff;
  margin-top: 70px;
`;
export const Hearder = styled.p`
  background-color: #484848;
  color: #fff;
  width: 20vw;
  height: 6vh;
  display: flex;
  justify-content: center;
  align-items: center;
  border-top-right-radius: 20px;
  border-top-left-radius: 20px;
`;
export const Body = styled.div`
  display: flex;
  gap: 70px;
  margin: 20px 40px 0 40px;
  line-height: 35px;
`;
export const Body1 = styled.div`
  .classp {
    color: #828282;
  }
  .total {
    margin-top: 90px;
    font-weight: 900;
    color: #000000;
  }
`;
export const Body2 = styled.div`
  .classp {
    color: #828282;
  }
  .totald {
    margin-top: 90px;
    font-weight: 900;
    color: #484848;
  }
`;
export const Buttom = styled.button`
    height: 50px;
    border: none;
    background-color: #9758A6;
    border-radius: 5px;
    color: #fff;
    font-weight: 900;

    &:hover {
      opacity: 0.7;
    }

    &:active {
      opacity: 0.5;
    }
`;
