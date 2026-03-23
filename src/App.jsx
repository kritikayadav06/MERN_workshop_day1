import { BrowserRouter, Routes, Route } from "react-router-dom";
import Alljobs from "./components/pages/Alljobs";
import About from "./components/pages/About";
import Navbar from "./components/pages/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Alljobs />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;