import { useEffect, useState } from "react";

const initialState = {
  title: "",
  description: "",
  category: "Academic",
  status: "Pending",
};

export default function GrievanceForm({ onSubmit, editingItem, cancelEdit }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingItem) {
      setForm({
        title: editingItem.title,
        description: editingItem.description,
        category: editingItem.category,
        status: editingItem.status,
      });
    } else {
      setForm(initialState);
    }
  }, [editingItem]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!editingItem) setForm(initialState);
  };

  return (
    <form className="glass form-card" onSubmit={handleSubmit}>
      <div className="section-head">
        <p className="eyebrow">Manage Complaint</p>
        <h3>{editingItem ? "Update Grievance" : "Submit New Grievance"}</h3>
      </div>

      <div className="grid-two">
        <input
          type="text"
          name="title"
          placeholder="Enter grievance title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <select name="category" value={form.category} onChange={handleChange}>
          <option value="Academic">Academic</option>
          <option value="Hostel">Hostel</option>
          <option value="Transport">Transport</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <textarea
        name="description"
        placeholder="Write grievance description"
        value={form.description}
        onChange={handleChange}
        rows="5"
        required
      />

      <div className="grid-two">
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="Pending">Pending</option>
          <option value="Resolved">Resolved</option>
        </select>

        <div>
          <button type="submit">
            {editingItem ? "Update" : "Submit"}
          </button>

          {editingItem && (
            <button type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}