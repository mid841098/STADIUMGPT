import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Crowd from "./pages/Crowd";
import Navigation from "./pages/Navigation";
import Food from "./pages/Food";
import Emergency from "./pages/Emergency";
import Schedule from "./pages/Schedule";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/crowd" element={<Crowd />} />
        <Route path="/navigation" element={<Navigation />} />
        <Route path="/food" element={<Food />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/schedule" element={<Schedule />} />
      </Routes>
    </>
  );
}

export default App;