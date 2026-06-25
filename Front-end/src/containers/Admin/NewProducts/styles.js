// import styled from "styled-components";

// export const Container = styled.div`
//   background-color: #f0f0f0;
//   color: white;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// `;
// export const ContainerForm = styled.div`
//   background-color: #363636;
//   width: 447px;
//   height: 600px;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   border-radius: 14px;

//   form {
//     display: flex;
//     flex-direction: column;
//     gap: 10px;

//     input {
//       width: 320px;
//       height: 40px;
//       border-radius: 5px;
//       border: none;
//     }

//     label {
//       font-size: 20px;
//       font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
//     }

//     input::placeholder {
//       color: #aaa;
//       font-size: 14px;
//       font-style: italic;
//       opacity: 1;
//     }

//     input {
//       padding-left: 10px;
//     }

//     input:focus::placeholder {
//       color: #ccc;
//       outline: none;
//       border-color: #9758a6;
//       box-shadow: 0 0 5px rgba(151, 88, 166, 0.5);
//     }

//     input:focus {
//       outline: none;
//     }

//     span {
//       color: #cf4a55;
//       height: 20px;
//     }
//   }
// `;
// export const InputGrup = styled.div`
//   div {
//     display: flex;
//     gap: 10px;
//     input {
//       height: 15px;
//       width: 15px;
//       cursor: pointer;
//     }

//     label {
//       height: 30px;
//     }
//   }
// `;
import styled from "styled-components";

export const Container = styled.div`
  background-color: #f0f0f0;
  color: white;

  display: flex;
  justify-content: center;
  align-items: center;

  min-height: 100vh;
  padding: 20px;
`;

export const ContainerForm = styled.div`
  background-color: #363636;

  width: 447px;
  min-height: 600px;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 14px;
  padding: 20px;

  form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;

    input {
      width: 320px;
      height: 40px;

      border-radius: 5px;
      border: none;
      padding-left: 10px;
    }

    label {
      font-size: 20px;
      font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
    }

    input::placeholder {
      color: #aaa;
      font-size: 14px;
      font-style: italic;
      opacity: 1;
    }

    input:focus::placeholder {
      color: #ccc;
    }

    input:focus {
      outline: none;
      border-color: #9758a6;
      box-shadow: 0 0 5px rgba(151, 88, 166, 0.5);
    }

    span {
      color: #cf4a55;
      min-height: 20px;
    }
  }

  @media (max-width: 768px) {
    width: 90%;
    min-height: auto;

    form {
      input {
        width: 100%;
      }

      label {
        font-size: 18px;
      }
    }
  }

  @media (max-width: 480px) {
    width: 100%;

    form {
      input {
        width: 100%;
        height: 38px;
      }

      label {
        font-size: 16px;
      }
    }
  }
`;

export const InputGrup = styled.div`
  div {
    display: flex;
    align-items: center;
    gap: 10px;

    input {
      width: 15px;
      height: 15px;
      cursor: pointer;
    }

    label {
      height: auto;
      font-size: 16px;
    }
  }

  @media (max-width: 480px) {
    div {
      gap: 8px;

      label {
        font-size: 14px;
      }
    }
  }
`;