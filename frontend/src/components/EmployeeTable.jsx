const fmt = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export default function EmployeeTable({ employees, onView, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Joined</th>
            <th>Status</th>
            <th className="right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e._id}>
              <td>
                <div className="emp-cell">
                  <div className="avatar">{e.name.charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="emp-name">{e.name}</div>
                    <div className="muted">{e.email}</div>
                  </div>
                </div>
              </td>
              <td>{e.phone}</td>
              <td>{e.department}</td>
              <td>{e.designation}</td>
              <td>{fmt(e.joiningDate)}</td>
              <td>
                <span className={`badge ${e.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                  {e.status}
                </span>
              </td>
              <td className="right actions">
                <button className="btn btn-sm" onClick={() => onView(e)}>View</button>
                <button className="btn btn-sm" onClick={() => onEdit(e)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(e)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
