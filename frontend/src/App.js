import { BrowserRouter, Routes, Route } from "react-router-dom"; 
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import ProtectedRoute from "./components/protectRoutes";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard/>
            </ProtectedRoute>
          }
        />
        
      </Routes>
    </BrowserRouter>
  );
}
