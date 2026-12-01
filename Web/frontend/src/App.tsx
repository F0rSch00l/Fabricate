import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/Homepage';
import Footer from './components/Footer';

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <div className="flex-grow-1">
          <HomePage />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;