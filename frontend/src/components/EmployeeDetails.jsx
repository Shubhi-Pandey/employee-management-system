const fmt = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export default function EmployeeDetails({ employee, onClose, onEdit }) {
  const rows = [
    ['Email', employee.email],
    ['Phone', employee.phone],
    ['Department', employee.department],
    ['Designation', employee.designation],
    ['Joining Date', fmt(employee.joiningDate)],
    ['Record Created', fmt(employee.createdAt)],
    ['Last Updated', fmt(employee.updatedAt)],
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Employee Details</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="details-top">
          <div className="avatar avatar-lg">{employee.name.charAt(0).toUpperCase()}</div>
          <div>
            <h3>{employee.name}</h3>
            <span className={`badge ${employee.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
              {employee.status}
            </span>
          </div>
        </div>

        <dl className="details-list">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={() => onEdit(employee)}>Edit</button>
        </div>
      </div>
    </div>
  );
}
