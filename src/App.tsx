import { BrowserRouter, Route, Routes } from "react-router";
import ContextAPI from "./ContextAPI/ContextAPI";
import Navbar from "./components/Navbar";
import MouseEffect from "./MouseEffect/MouseEffect.tsx";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/context-api" element={<ContextAPI />} />
        <Route path="/mouse-effect" element={<MouseEffect />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
