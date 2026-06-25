import styled from "styled-components";

export const Container = styled.div`
  display: grid;
  grid-template-columns: minmax(220px, 280px) 1fr;
  min-height: 100vh;

  main {
    display: flex;
    flex-direction: column;
    width: 100%;
    background-color: ${(props) => props.theme.secondWhite};
    overflow-y: auto;
  }

  section {
    margin: 0 auto;
    padding: 40px 20px;
    max-width: 1200px;
    width: 100%;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;

    main {
      min-height: auto;
    }

    section {
      padding: 20px 15px;
    }
  }
`;