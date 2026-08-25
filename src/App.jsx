import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Footer from './Common/Footer';
import Registration from './Common/Registration';
import ForgotPassword from './Common/ForgotPassword';
function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Registration/>} />
          <Route path="/forgotpassword" element={<ForgotPassword/>} />
        </Routes>
        
        <Footer/>
    </BrowserRouter>
  );
}

export default App
