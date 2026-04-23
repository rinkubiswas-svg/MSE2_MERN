export default function GrievanceList({ grievances, onEdit, onDelete }) {
  if (!grievances.length) {
    return (
      <div className="glass empty-state">
        <h3>No grievances found</h3>
        <p>Submit a grievance or try another search term.</p>
      </div>
    );
  }

  return (
    <div className="grievance-grid">
      {grievances.map((item) => (
        <div key={item._id} className="glass grievance-card">
          <div className="card-top">
            <div>
              <h3>{item.title}</h3>
              <p className="muted">{item.category}</p>
            </div>
            <span className={`status-pill ${item.status.toLowerCase()}`}>
              {item.status}
            </span>
          </div>

          <p className="desc">{item.description}</p>

          <div className="meta-row">
            <span>Date: {new Date(item.date).toLocaleDateString()}</span>
          </div>

          <div className="button-row">
            <button onClick={() => onEdit(item)}>Edit</button>
            <button className="danger-btn" onClick={() => onDelete(item._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}