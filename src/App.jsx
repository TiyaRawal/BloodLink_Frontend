import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Footer from './Common/Footer';
import Registration from './Common/Registration';
function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Registration/>} />
        </Routes>
        
        <Footer/>
    </BrowserRouter>
  );
}

export default App
