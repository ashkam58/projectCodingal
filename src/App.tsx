import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import WebDevPractice from './pages/WebDevPractice';
import PythonPractice from './pages/PythonPractice';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/webdev" element={<WebDevPractice />} />
        <Route path="/python" element={<PythonPractice />} />
      </Routes>
    </Router>
  );
}

export default App;
