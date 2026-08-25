import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Registration from './Common/Registration';
import ForgotPassword from './Common/ForgotPassword';
import AdminSidebar from './Admin/AdminSidebar';
function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Registration/>} />
          <Route path="/forgotpassword" element={<ForgotPassword/>} />
          <Route path="/adminsidebar" element={<AdminSidebar/>} />
        </Routes>
        
    </BrowserRouter>
  );
}

export default App
