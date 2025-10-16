import { Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './components/SignInScreen';
import { AdminScreen } from './pages/AdminScreen';
import { EmployeeScreen } from './pages/EmployeeScreen';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/admin" element={<AdminScreen />} />
      <Route path="/manager" element={<AdminScreen />} />
      <Route path="/employee" element={<EmployeeScreen />} />
    </Routes>
  );
}

export default App;
