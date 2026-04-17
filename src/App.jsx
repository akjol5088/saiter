
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CinemaProvider } from './context/CinemaContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Sessions from './pages/Sessions';
import SeatBooking from './pages/SeatBooking';
import MyTickets from './pages/MyTickets';
import Contact from './pages/Contact';
import './index.css';

function App() {
  return (
    <Router>
      <CinemaProvider>
        <div className="app">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/sessions" element={<Sessions />} />
              <Route path="/booking" element={<SeatBooking />} />
              <Route path="/my-tickets" element={<MyTickets />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
        </div>
      </CinemaProvider>
    </Router>
  );
}

export default App;
