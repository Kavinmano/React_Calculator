import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  body {
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
  }

  header {
    color: ${({ theme }) => theme.colors.headerText};
  }

  .keypad {
    background-color: ${({ theme }) => theme.colors.keypad};
  }

  .operator {
    border-radius: 5px;
    background-color: ${({ theme }) => theme.colors.key};
    box-shadow: 0px 3px ${({ theme }) => theme.colors.keyShadow};
    color: ${({ theme }) => theme.colors.keyText};
    
    &:hover {
      background-color: ${({ theme }) => theme.colors.numberKeyHover};
    }
  }

  .screen {
    border-radius: 5px;
    background-color: ${({ theme }) => theme.colors.screen};
    color: ${({ theme }) => theme.colors.screenText};
  }

  .reset {
    border-radius: 5px;
    background-color: ${({ theme }) => theme.colors.actionKey};
    box-shadow: 0px 3px ${({ theme }) => theme.colors.actionKeyShadow};
    color: ${({ theme }) => theme.colors.actionKeyText};
  }

  .equal {
    border-radius: 5px;
    background-color: ${({ theme }) => theme.colors.equalKey};
    box-shadow: 0px 3px ${({ theme }) => theme.colors.equalKeyShadow};
    color: ${({ theme }) => theme.colors.equalKeyText};
  }

  button {
    border: none;
    outline: none;
    font-family: inherit;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }
`;
