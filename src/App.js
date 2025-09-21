import Navbar from './components/NavbarComponents/Navbar';
import Home from './components/HomeComponents/Home';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ExplorePlywood from './components/HomeComponents/ExplorePlywood';

function App() {
  return (
    
    <Router>
      <div className="App">
        <Navbar />
      </div>
      <div>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/plywood" element={<ExplorePlywood />} /> 
          </Routes>
        </div>
    </Router>
  );
}

export default App;
