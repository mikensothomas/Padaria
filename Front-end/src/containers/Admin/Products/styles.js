// import styled from "styled-components";

// export const Container = styled.div``;
// export const ImagemProducts = styled.img`
//   height: 50px;
//   width: 80px;
//   border-radius: 15px;
// `;
// export const EditButton = styled.button`
//   border: none;
//   background: none;

//   :hover {
//     border-radius: 20px;
//     color: green;
//     opacity: 0.5;
//   }

//   .edit {
//     height: 20px;
//     width: 20px;
//   }
// `;

// export const ReomveButton = styled.button`
//   border: none;
//   background: none;

//   :hover {
//     border-radius: 20px;
//     color: red;
//     opacity: 0.5;
//   }

//   .remove {
//     height: 20px;
//     width: 20px;
//   }
// `;

// export const Button = styled.div`
//   display: flex;
//   gap: 30px;
//   margin-left: 60px;
// `

import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
`;

export const ImagemProducts = styled.img`
  width: 80px;
  height: 50px;
  border-radius: 15px;
  object-fit: cover;

  @media (max-width: 768px) {
    width: 65px;
    height: 45px;
  }

  @media (max-width: 480px) {
    width: 55px;
    height: 40px;
  }
`;

export const EditButton = styled.button`
  border: none;
  background: none;
  cursor: pointer;

  &:hover {
    border-radius: 20px;
    color: green;
    opacity: 0.5;
  }

  .edit {
    width: 20px;
    height: 20px;

    @media (max-width: 480px) {
      width: 18px;
      height: 18px;
    }
  }
`;

export const ReomveButton = styled.button`
  border: none;
  background: none;
  cursor: pointer;

  &:hover {
    border-radius: 20px;
    color: red;
    opacity: 0.5;
  }

  .remove {
    width: 20px;
    height: 20px;

    @media (max-width: 480px) {
      width: 18px;
      height: 18px;
    }
  }
`;

export const Button = styled.div`
  display: flex;
  gap: 30px;
  margin-left: 60px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 20px;
    margin-left: 20px;
  }

  @media (max-width: 480px) {
    gap: 15px;
    margin-left: 10px;
    justify-content: center;
  }
`;