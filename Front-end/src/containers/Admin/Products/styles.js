import styled from "styled-components";

export const Container = styled.div``;
export const ImagemProducts = styled.img`
  height: 50px;
  width: 80px;
  border-radius: 15px;
`;
export const EditButton = styled.button`
  border: none;
  background: none;

  :hover {
    border-radius: 20px;
    color: green;
    opacity: 0.5;
  }

  .edit {
    height: 20px;
    width: 20px;
  }
`;

export const ReomveButton = styled.button`
  border: none;
  background: none;

  :hover {
    border-radius: 20px;
    color: red;
    opacity: 0.5;
  }

  .remove {
    height: 20px;
    width: 20px;
  }
`;

export const Button = styled.div`
  display: flex;
  gap: 30px;
  margin-left: 60px;
`
