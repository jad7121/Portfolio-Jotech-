import { useState } from 'react'; // 👈 Import useState
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import SplashScreen from './components/SplashScreen'; // 👈 Import your new component
import Contact from './pages/Contact';
import About from './pages/About';


function App() {
  // 1. Create a state to track if we are loading
  const [isLoading, setIsLoading] = useState(true);

  // 2. If loading, show ONLY the Splash Screen
  if (isLoading) {
    return <SplashScreen onComplete={() => setIsLoading(false)} />;
  }

  // 3. Otherwise, show the full website
  return (
    <Router>
      <Navbar /> {/* You might need to pass theme props here if you did that earlier */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />

      </Routes>
    </Router>
  );
}

export default App;