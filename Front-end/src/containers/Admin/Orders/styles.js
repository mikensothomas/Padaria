// import Select from 'react-select'
// import styled from 'styled-components'

// export const SelectStatus = styled(Select)`
//     /* width: 60px; */

// `

// export const Filter = styled.div`
//     display: flex;
//     justify-content: center;
//     margin: 28px 0;
//     gap: 50px;
// `
// export const FilterOptions = styled.button`
//     cursor: pointer;
//     background: none;
//     border: none;
//     color: ${(props) => props.$isActiveStatus ? props.theme.purple: props.theme.darkGray};
//     font-size: 18px;
//     border-bottom: ${(props) => props.$isActiveStatus ? `3px solid ${props.theme.purple}`: 'none'};
//     line-height: 20px;
//     padding-bottom: 5px;
// `

import Select from 'react-select';
import styled from 'styled-components';

export const SelectStatus = styled(Select)`
  min-width: 180px;

  @media (max-width: 768px) {
    min-width: 150px;
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;

export const Filter = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  gap: 50px;
  margin: 28px 0;

  @media (max-width: 768px) {
    gap: 25px;
    flex-wrap: wrap;
  }

  @media (max-width: 480px) {
    gap: 15px;
    flex-direction: column;
    padding: 0 15px;
  }
`;

export const FilterOptions = styled.button`
  cursor: pointer;
  background: none;
  border: none;

  color: ${(props) =>
    props.$isActiveStatus
      ? props.theme.purple
      : props.theme.darkGray};

  font-size: 18px;
  line-height: 20px;

  padding-bottom: 5px;

  border-bottom: ${(props) =>
    props.$isActiveStatus
      ? `3px solid ${props.theme.purple}`
      : "none"};

  transition: 0.2s;

  &:hover {
    opacity: 0.8;
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;