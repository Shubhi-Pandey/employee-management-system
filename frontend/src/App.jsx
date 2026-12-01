import { useEffect, useState, useCallback } from 'react';
import * as api from './api';
import EmployeeTable from './components/EmployeeTable';
import EmployeeForm from './components/EmployeeForm';
import EmployeeDetails from './components/EmployeeDetails';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [formState, setFormState] = useState({ open: false, employee: null });
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getEmployees({ search, status });
      setEmployees(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, status]);

  // debounce search / filter changes
  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [load]);

  const handleSave = async (values) => {
    if (formState.employee) {
      await api.updateEmployee(formState.employee._id, values);
      notify('Employee updated successfully');
    } else {
      await api.createEmployee(values);
      notify('Employee added successfully');
    }
    setFormState({ open: false, employee: null });
    load();
  };

  const handleDelete = async (emp) => {
    if (!window.confirm(`Delete ${emp.name}? This cannot be undone.`)) return;
    try {
      await api.deleteEmployee(emp._id);
      notify('Employee deleted');
      load();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const active = employees.filter((e) => e.status === 'Active').length;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo">EM</span>
          <h1>Employee Management</h1>
        </div>
        <button className="btn btn-primary" onClick={() => setFormState({ open: true, employee: null })}>
          + Add Employee
        </button>
      </header>

      <main className="container">
        <section className="stats">
          <div className="stat-card">
            <span>Showing</span>
            <strong>{employees.length}</strong>
          </div>
          <div className="stat-card">
            <span>Active</span>
            <strong className="green">{active}</strong>
          </div>
          <div className="stat-card">
            <span>Inactive</span>
            <strong className="red">{employees.length - active}</strong>
          </div>
        </section>

        <section className="card">
          <div className="toolbar">
            <input
              className="search"
              placeholder="Search by name, email, phone, department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {loading && (
            <div className="state">
              <div className="spinner" />
              <p>Loading employees...</p>
            </div>
          )}

          {!loading && error && (
            <div className="state">
              <div className="alert alert-error">{error}</div>
              <button className="btn" onClick={load}>Retry</button>
            </div>
          )}

          {!loading && !error && employees.length === 0 && (
            <div className="state">
              <p>No employees found.</p>
            </div>
          )}

          {!loading && !error && employees.length > 0 && (
            <EmployeeTable
              employees={employees}
              onView={setSelected}
              onEdit={(e) => setFormState({ open: true, employee: e })}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>

      {formState.open && (
        <EmployeeForm
          initial={formState.employee}
          onSubmit={handleSave}
          onClose={() => setFormState({ open: false, employee: null })}
        />
      )}

      {selected && (
        <EmployeeDetails
          employee={selected}
          onClose={() => setSelected(null)}
          onEdit={(e) => {
            setSelected(null);
            setFormState({ open: true, employee: e });
          }}
        />
      )}

      {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}
    </div>
  );
}
