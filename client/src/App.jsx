import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { EmployeeProvider } from './context/EmployeeContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
// Pages will be created next
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import EmployeeForm from './pages/EmployeeForm'; // reused for Add/Edit

function App() {
  return (
    <Router>
      <AuthProvider>
        <EmployeeProvider>
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/add-employee"
                element={
                  <PrivateRoute adminOnly={true}>
                    <EmployeeForm />
                  </PrivateRoute>
                }
              />
              <Route
                path="/edit-employee/:id"
                element={
                  <PrivateRoute adminOnly={true}>
                    <EmployeeForm />
                  </PrivateRoute>
                }
              />
            </Routes>
          </div>
        </EmployeeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
