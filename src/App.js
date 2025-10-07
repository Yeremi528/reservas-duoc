import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import HotelBookingScreen from './pages/home';
import LoginScreen from './pages/login';
import RegisterScreen from './pages/register';
import RoomsView from './pages/rooms';
import RoomDetail from './pages/room';
import ProfileView from './pages/profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HotelBookingScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen/>} />
        <Route path="/rooms" element={<RoomsView/>} />
        <Route path="/room" element={<RoomDetail/>} />
        <Route path="/profile" element={<ProfileView />} />
      </Routes>
    </Router>
  );
}

export default App;
