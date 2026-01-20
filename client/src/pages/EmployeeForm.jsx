import { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeContext from '../context/EmployeeContext';

const EmployeeForm = () => {
    const { addEmployee, updateEmployee, employees } = useContext(EmployeeContext);
    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        designation: 'HR',
        gender: 'Male',
        course: 'MCA',
        image: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Load employee if in edit mode
    useEffect(() => {
        if (id) {
            const emp = employees.find(e => e._id === id);
            if (emp) {
                setFormData({
                    name: emp.name,
                    email: emp.email,
                    mobile: emp.mobile,
                    designation: emp.designation,
                    gender: emp.gender,
                    course: emp.course,
                    image: emp.image || ''
                });
            }
        }
    }, [id, employees]);

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        let res;
        if (id) {
            res = await updateEmployee(id, formData);
        } else {
            res = await addEmployee(formData);
        }

        setLoading(false);

        if (res.success) {
            navigate('/');
        } else {
            setError(res.msg);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: 'auto' }}>
            <div className="card glass">
                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>{id ? 'Edit Employee' : 'Create Employee'}</h2>
                {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

                <form onSubmit={onSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label>Name</label>
                            <input type="text" name="name" value={formData.name} onChange={onChange} className="input-field" required />
                        </div>
                        <div>
                            <label>Email</label>
                            <input type="email" name="email" value={formData.email} onChange={onChange} className="input-field" required />
                        </div>
                        <div>
                            <label>Mobile No</label>
                            <input type="tel" name="mobile" value={formData.mobile} onChange={onChange} className="input-field" required />
                        </div>
                        <div>
                            <label>Designation</label>
                            <select name="designation" value={formData.designation} onChange={onChange} className="input-field">
                                <option value="HR">HR</option>
                                <option value="Manager">Manager</option>
                                <option value="Sales">Sales</option>
                                <option value="Developer">Developer</option>
                            </select>
                        </div>
                        <div>
                            <label>Gender</label>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                <label><input type="radio" name="gender" value="Male" checked={formData.gender === 'Male'} onChange={onChange} /> Male</label>
                                <label><input type="radio" name="gender" value="Female" checked={formData.gender === 'Female'} onChange={onChange} /> Female</label>
                            </div>
                        </div>
                        <div>
                            <label>Course</label>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                <label><input type="checkbox" name="course" value="MCA" checked={formData.course === 'MCA'} onChange={() => setFormData({ ...formData, course: 'MCA' })} /> MCA</label>
                                <label><input type="checkbox" name="course" value="BCA" checked={formData.course === 'BCA'} onChange={() => setFormData({ ...formData, course: 'BCA' })} /> BCA</label>
                                <label><input type="checkbox" name="course" value="BSC" checked={formData.course === 'BSC'} onChange={() => setFormData({ ...formData, course: 'BSC' })} /> BSC</label>
                            </div>
                        </div>
                        <div style={{ gridColumn: 'span 2' }}>
                            <label>Image URL</label>
                            <input type="text" name="image" value={formData.image} onChange={onChange} className="input-field" placeholder="https://..." />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                        {loading ? 'Processing...' : (id ? 'Update' : 'Submit')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EmployeeForm;
