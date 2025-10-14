import React from "react";
import { AppProvider } from "./context/Context";
import Main from "./Components/Sidebar/Main/Main";


function App() {
  return (
    <AppProvider>
        <Main/>      
    </AppProvider>
  );
}

export default App;
