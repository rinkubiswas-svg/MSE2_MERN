export default function SearchBar({ value, onChange, onSearch, onReset }) {
  return (
    <div className="search-row glass">
      <input
        type="text"
        placeholder="Search grievance by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button onClick={onSearch}>Search</button>
      <button className="secondary-btn" onClick={onReset}>Reset</button>
    </div>
  );
}