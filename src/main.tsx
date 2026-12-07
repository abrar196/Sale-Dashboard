import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import "./styles/global.css"


const theme=createTheme({
  palette:{
    mode:"light",
    primary:{
      main:"#2457c5"
    },
    
      background:{
        default:"#f4f6fb"

      
    }
  }
});
ReactDOM.createRoot(
  document.getElementById("root")!
  
).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <App/>
    </ThemeProvider>
  </React.StrictMode>
)
