import styled from "styled-components";

export const ThemeButton = styled.button`
  background-color: transparent;
  border: none;
  border-radius: 50%;
  width: 1rem;
  height: 0.8rem;
  cursor: pointer;
`;

// ===================== THEME OBJECTS =====================

// Basic theme (default)
export const basic = {
    name:"basic",
  colors: {
    background: "#3a4764",
    text: "#ffffff",
    headerText: "#ffffff",

    keypad: "#232c43",
    screen: "#182034",
    screenText: "#ffffff",

    key: "#eae3dc",
    keyText: "#444b5a",
    keyShadow: "#b4a597",
    numberKeyHover: "#ffffff",

    actionKey: "#637097",
    actionKeyText: "#ffffff",
    actionKeyShadow: "#404e72",

    equalKey: "#d03f2f",
    equalKeyText: "#ffffff",
    equalKeyShadow: "#93261a",
  }
};

// Light theme
export const light = {
    name:"light",
  colors: {
    background: "#e6e6e6",
    text: "#35352c",
    headerText: "#35352c",

    keypad: "#d1cccc",
    screen: "#ededed",
    screenText: "#000000",

    key: "#e5e4e1",
    keyText: "#000000",
    keyShadow: "#a69d91",
    numberKeyHover: "#ffffff",

    actionKey: "#388187",
    actionKeyText: "#ffffff",
    actionKeyShadow: "#1c6166",

    equalKey: "#c85402",
    equalKeyText: "#ffffff",
    equalKeyShadow: "#873901",
  }
};

// Dark theme
export const dark = {
    name:"dark",
  colors: {
    background: "#160628",
    text: "#ffe53d",
    headerText: "#ffe53d",

    keypad: "#1d0934",
    screen: "#1d0934",
    screenText: "#ffe53d",

    key: "#341c4f",
    keyText: "#ffe53d",
    keyShadow: "#871c9c",
    numberKeyHover: "#6c34ac",

    actionKey: "#58077d",
    actionKeyText: "#ffffff",
    actionKeyShadow: "#bc15f4",

    equalKey: "#00e0d1",
    equalKeyText: "#000000",
    equalKeyShadow: "#6cf9f2",
  }
};
