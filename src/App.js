

import Router, {BrowserRouter,Route,Routes} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import OurTeam from './pages/OurTeam';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import 'jquery'; import 'popper.js'; import 'bootstrap/dist/js/bootstrap.min.js';
import "./App.css";


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/ our-team"element={<OurTeam/>} />
       <Route path="/ about"element={<About/>} />
       <Route path="/ Contact"element={<Contact/>} />
      
    </Routes>

    
    </BrowserRouter>
  );
}

export default App;
