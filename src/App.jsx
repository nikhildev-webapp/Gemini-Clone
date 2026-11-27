import { AppProvider } from "./context/Context";
import Main from "./Components/Sidebar/Main/Main";
import Sidebar from "./Components/Sidebar/Sidebar";

function App() {
  return (
    <AppProvider>
      <div className="app-shell">
        <Sidebar />
        <Main />
      </div>
    </AppProvider>
  );
}

export default App;
