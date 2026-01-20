import { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import EmployeeContext from '../context/EmployeeContext';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const { employees, getEmployees, loading, deleteEmployee } = useContext(EmployeeContext);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        getEmployees();
    }, []);

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Employee List</h2>
                {user?.role === 'admin' && (
                    <Link to="/add-employee" className="btn btn-primary">Create Employee</Link>
                )}
            </div>

            <div className="card glass">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>
                            <th style={{ padding: '1rem' }}>Image</th>
                            <th style={{ padding: '1rem' }}>Name</th>
                            <th style={{ padding: '1rem' }}>Email</th>
                            <th style={{ padding: '1rem' }}>Mobile</th>
                            <th style={{ padding: '1rem' }}>Designation</th>
                            <th style={{ padding: '1rem' }}>Gender</th>
                            <th style={{ padding: '1rem' }}>Course</th>
                            <th style={{ padding: '1rem' }}>Create Date</th>
                            {user?.role === 'admin' && <th style={{ padding: '1rem' }}>Action</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {employees.length === 0 ? (
                            <tr><td colSpan="9" style={{ padding: '1rem', textAlign: 'center' }}>No Employees Found</td></tr>
                        ) : (
                            employees.map((emp) => (
                                <tr key={emp._id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                                    <td style={{ padding: '1rem' }}>
                                        {emp.image ? <img src={emp.image} alt={emp.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} /> : 'N/A'}
                                    </td>
                                    <td style={{ padding: '1rem' }}>{emp.name}</td>
                                    <td style={{ padding: '1rem' }}>{emp.email}</td>
                                    <td style={{ padding: '1rem' }}>{emp.mobile}</td>
                                    <td style={{ padding: '1rem' }}>{emp.designation}</td>
                                    <td style={{ padding: '1rem' }}>{emp.gender}</td>
                                    <td style={{ padding: '1rem' }}>{emp.course}</td>
                                    <td style={{ padding: '1rem' }}>{new Date(emp.createDate).toLocaleDateString()}</td>
                                    {user?.role === 'admin' && (
                                        <td style={{ padding: '1rem' }}>
                                            <Link to={`/edit-employee/${emp._id}`} className="btn" style={{ background: '#3b82f6', color: 'white', marginRight: '0.5rem', fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}>Edit</Link>
                                            <button onClick={() => deleteEmployee(emp._id)} className="btn btn-danger" style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}>Delete</button>
                                        </td>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
