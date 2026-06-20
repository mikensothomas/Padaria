import styled from "styled-components";

export const Root = styled.table`
  margin-top: 20px;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 20px;
  margin: 70px;
`;
export const Header = styled.thead`
    
`;

export const Tr = styled.tr`
    .carrinho,
    .quantity,
    .total,
    .price {
        font-weight: 900;
    }

    .productCartAdd {
      color: #5C2669;
      font-weight: 700;
      cursor: pointer;
      position: absolute;
      left: 23%;
      top: 70%;
    }
`;
export const Th = styled.th`
  padding: 16px;
  text-align: left;
  color: #fff;
  background-color: #484848;
  border-bottom: 1px solid #cdcdcd;

  &:last-child {
    border-top-right-radius: 20px;
  }
  &:first-child {
    border-top-left-radius: 20px;
  }
`;
export const Td = styled.td`
  padding: 16px;
  color: #484848;
  font-weight: 500;
  line-height: 115%;
`;

export const Body = styled.tbody``;
