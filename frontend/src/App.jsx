import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:9090/api/items';

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', quantity: '' });
  const [editId, setEditId] = useState(null);

  // GET all items
  const fetchItems = () => {
    axios.get(API).then(res => setItems(res.data));
  };

  useEffect(() => { fetchItems(); }, []);

  // POST or PUT
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, price: parseFloat(form.price), quantity: parseInt(form.quantity) };

    if (editId) {
      axios.put(API + '/' + editId, data).then(() => {
        setEditId(null);
        setForm({ name: '', description: '', price: '', quantity: '' });
        fetchItems();
      });
    } else {
      axios.post(API, data).then(() => {
        setForm({ name: '', description: '', price: '', quantity: '' });
        fetchItems();
      });
    }
  };

  // DELETE
  const handleDelete = (id) => {
    axios.delete(API + '/' + id).then(() => fetchItems());
  };

  // Edit button
  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({ name: item.name, description: item.description || '', price: item.price || '', quantity: item.quantity || '' });
  };

  return (
    <div>
      <h1>EndSem - Item Management</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          <input placeholder="Price" type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
          <input placeholder="Quantity" type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} />
          <button type="submit">{editId ? 'Update' : 'Add Item'}</button>
          {editId && <button type="button" onClick={() => { setEditId(null); setForm({ name: '', description: '', price: '', quantity: '' }); }}>Cancel</button>}
        </div>
      </form>

      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Description</th><th>Price</th><th>Quantity</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.description}</td>
              <td>{item.price}</td>
              <td>{item.quantity}</td>
              <td>
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
