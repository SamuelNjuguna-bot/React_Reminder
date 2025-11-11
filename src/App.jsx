import { Routes, Route } from "react-router-dom";
import Homepage from "./Pages/HomePage/Homepage";
import AboutUs from "./Pages/AboutUs";
import TripTypes from "./Pages/TripTypes";
import Destinations from "./Pages/Destinations";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage />}></Route>
        <Route path="/about" element={<AboutUs/>}></Route>
        <Route path="/destinations" element={<Destinations/>}></Route>
        <Route path="/triptypes" element={<TripTypes/>}></Route>
      </Routes>
    </>
  );
}

export default App;
