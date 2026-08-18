import Home from "./pages/Home";
import Career from "./pages/Career";
import Skill from "./pages/Skill";
import Roadmap from "./pages/Roadmap";
import Navbar from "./SkillPathNavbar";
import CareerRecommendation from "./pages/CareerRecommendation";
import GraphRoadmap from "./pages/GraphRoadmap";
import Recommend from "./pages/Recommend";
import Dashboard from "./pages/Dashboard";

import { Routes, Route } from "react-router-dom";

function App() {

  return <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/career/:name" element={<Career />} />
      <Route path="/skill/:name" element={<Skill />} />
      <Route path="/roadmap/:career" element={<Roadmap />}/>
      <Route path="/career-recommendation" element={<CareerRecommendation />}/>
      <Route path="/graph/:career" element={<GraphRoadmap />}/>
      <Route path="/recommend" element={<Recommend/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
    </Routes>
  </>
}

export default App;