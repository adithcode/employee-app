import { createContext, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from './AuthContext';

const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);
    const { token } = useContext(AuthContext);

    const getEmployees = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:5000/api/employees');
            setEmployees(res.data);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const addEmployee = async (employeeData) => {
        try {
            const res = await axios.post('http://localhost:5000/api/employees', employeeData);
            setEmployees([res.data, ...employees]);
            return { success: true };
        } catch (err) {
            return { success: false, msg: err.response?.data?.msg || 'Error adding employee' };
        }
    };

    const updateEmployee = async (id, employeeData) => {
        try {
            const res = await axios.put(`http://localhost:5000/api/employees/${id}`, employeeData);
            setEmployees(employees.map(emp => emp._id === id ? res.data : emp));
            return { success: true };
        } catch (err) {
            return { success: false, msg: err.response?.data?.msg || 'Error updating employee' };
        }
    };

    const deleteEmployee = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/employees/${id}`);
            setEmployees(employees.filter(emp => emp._id !== id));
            return { success: true };
        } catch (err) {
            return { success: false, msg: err.response?.data?.msg || 'Error deleting employee' };
        }
    };

    return (
        <EmployeeContext.Provider value={{ employees, loading, getEmployees, addEmployee, updateEmployee, deleteEmployee }}>
            {children}
        </EmployeeContext.Provider>
    );
};

export default EmployeeContext;
