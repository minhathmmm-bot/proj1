import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Landing from './Landing.jsx';
import Menu from './Menu.jsx';
import Rewards from './Rewards.jsx';
import Giftcard from './Giftcard.jsx';
import Store from './store.jsx';
import Order from './order.jsx';
import './App.css';
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/menu" element={<Menu/>} />
        <Route path="/rewards" element={<Rewards/>} />
        <Route path="/gifts" element={<Giftcard/>} />
        <Route path="/stores" element={<Store/>} />
        <Route path="/order" element={<Order/>} />
      </Routes>
    </BrowserRouter>
  );
}


export default App;
