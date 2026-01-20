import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const PrivateRoute = ({ children, adminOnly = false }) => {
    const { user, loading, token } = useContext(AuthContext);

    if (!token) {
        return <Navigate to="/login" />;
    }

    if (loading) {
        return <div>Loading...</div>; // Or a spinner
    }

    if (adminOnly && user?.role !== 'admin') {
        return <div className="container">Access Denied: Admins only.</div>;
    }

    return children;
};

export default PrivateRoute;
