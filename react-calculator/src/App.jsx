// import { useState } from 'react'
import React, { useState, useEffect } from "react";

import './App.css'
import Header from './components/Header'
import { GlobalStyles } from './styled/GlobalStyles'
import { ThemeProvider } from 'styled-components'
import {basic} from './styled/Theme.style'

function App() {
  const [selectedTheme,setSelectedTheme] = useState(basic)
  
  const handleChangeTheme = (theme) => {
    setSelectedTheme(theme)
    toggleTheme(theme);
    localStorage.setItem("current-theme",JSON.stringify(theme));
  };

  const toggleTheme =(theme) => {
    const themeBtns = document.querySelectorAll(".theme-btn")
        if(themeBtns.classList.contains(theme.name)){
          themeBtns.classList.add("active");
        }
        else{
          themeBtns.classList.remove("active");
        }
  }

  useEffect(() => {
    const currentTheme = JSON.parse(localStorage.getItem("current-theme"))
    if(currentTheme)
    {
        setSelectedTheme(currentTheme)
        toggleTheme(theme);
    }
  },[]);

  return (
    <ThemeProvider theme = {selectedTheme}>
      <GlobalStyles/>
      <Header handleChangeTheme ={handleChangeTheme} />
    </ThemeProvider>
  )
}

export default App
