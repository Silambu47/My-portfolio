
import React from "react";
import './App.css';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Home/Navelement";
import Contactinfo from "./Contact/Contact";
import ProjectTable from "./Tablecomponents/ProjectTable";
import AboutMe from "./Aboutme/about";
import Resume from "./Resume/Resume";
import Footer from "./Footer/Footer";
import Projects from './ProjectCompo/Project';
// import Experience1 from "../Experience/Experience";\
import Experience1 from "./Experience/Experience";
import Sidebar from "./Home/Sidebar";


function App() {
  const [activeSection, setActiveSection] = React.useState("home");
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  return (
    <Router>
      <div>
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} open={sidebarOpen} setOpen={setSidebarOpen} />
        <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
        <Routes>
          <Route path="/About-Me" element={<AboutMe />} />
          <Route path="/Viewtablemat" element={<ProjectTable />} />
          <Route path="/Experience" element={<Experience1 />} />
          <Route path="/Project" element={<Projects />} />
          <Route path="/Contact" element={<Contactinfo />} />
          <Route path="/Footer" element={<Footer />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
