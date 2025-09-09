import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import CakeView from "./components/CakeView";
import UserView from "./components/UserView";

function App() {
  return (
    <>
      <div>
        <CakeView />
        <UserView />
      </div>
    </>
  );
}

export default App;
