import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    itemName: "",
    description: "",
    type: "Lost",
    location: "",
    date: "",
    contactInfo: "",
  });

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const API = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API}/items`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setItems(res.data);
    } catch {
      alert("Unauthorized");
      navigate("/login");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addItem = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/items`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Item added");
      fetchItems();
    } catch {
      alert("Error adding item");
    }
  };

  const deleteItem = async (id) => {
    try {
      await axios.delete(`${API}/items/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchItems();
    } catch {
      alert("Delete failed");
    }
  };

  const searchItems = async () => {
    try {
      const res = await axios.get(
        `${API}/items/search?name=${search}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setItems(res.data);
    } catch {
      alert("Search failed");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <h2>Dashboard</h2>

      <button className="btn btn-danger mb-3" onClick={logout}>
        Logout
      </button>

      {/* Add Item */}
      <form onSubmit={addItem} className="card p-3 mb-4">
        <h4>Add Item</h4>

        <input className="form-control my-2" name="itemName" placeholder="Item Name" onChange={handleChange} required />
        <input className="form-control my-2" name="description" placeholder="Description" onChange={handleChange} required />
        <input className="form-control my-2" name="location" placeholder="Location" onChange={handleChange} required />
        <input className="form-control my-2" name="date" type="date" onChange={handleChange} required />
        <input className="form-control my-2" name="contactInfo" placeholder="Contact" onChange={handleChange} required />

        <select className="form-control my-2" name="type" onChange={handleChange}>
          <option>Lost</option>
          <option>Found</option>
        </select>

        <button className="btn btn-primary">Add Item</button>
      </form>

      {/* Search */}
      <div className="mb-3">
        <input
          className="form-control"
          placeholder="Search item..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn btn-info mt-2" onClick={searchItems}>
          Search
        </button>
      </div>

      {/* Items List */}
      {items.map((item) => (
        <div key={item._id} className="card p-3 mb-2">
          <h5>{item.itemName}</h5>
          <p>{item.description}</p>
          <p><b>Type:</b> {item.type}</p>
          <p><b>Location:</b> {item.location}</p>
          <p><b>Date:</b> {item.date}</p>
          <p><b>Contact:</b> {item.contactInfo}</p>

          <button
            className="btn btn-danger"
            onClick={() => deleteItem(item._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;