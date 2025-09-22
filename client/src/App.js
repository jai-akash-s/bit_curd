import { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const API = "http://localhost:4000";

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({
    name: "", age: "", email: "",
    department: "",
    phone: "",
    address: "",
    year: ""
  });

  // Form edit
  const [editid, setEditId] = useState(null);
  const [editform, setEditForm] = useState({
    name: "", age: "", email: "",
    department: "",
    phone: "",
    address: "",
    year: ""
  });

  // Read user
  async function load() {
    const res = await axios.get(`${API}/`); // request sent
    setPeople(res.data); // response received
  }
  useEffect(() => { load(); }, []);

  // Create User
  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.age) return alert("Enter name & age");

    const res = await axios.post(`${API}/`, {
      name: form.name,
      age: Number(form.age),
      email: form.email,
      department: form.department,
      phone: form.phone,
      address: form.address,
      year: Number(form.year)
    });

    setPeople([...people, res.data]);

    // Reset form
    setForm({
      name: "",
      age: "",
      email: "",
      department: "",
      phone: "",
      address: "",
      year: ""
    });
  }

  // Edit User
  function startEdit(p) {
    setEditId(p._id);
    setEditForm({
      name: p.name,
      age: Number(p.age),
      email: p.email,
      department: p.department,
      phone: p.phone,
      address: p.address,
      year: p.year
    });
  }

  // Cancel Edit
  function cancelEdit() {
    setEditId(null);
  }

  // Save Edit Updates
  async function saveEdit(id) {
    if (!editform.name || !editform.age || !editform.email|| !editform.department || !editform.phone || !editform.address ||!editform.year) 
      return alert("Enter every field that require");

    const res = await axios.put(`${API}/${id}`, {
      name: editform.name,
      age: Number(editform.age),
      email: editform.email,
      department: editform.department,
      phone: editform.phone,
      address: editform.address,
      year: Number(editform.year)
    });

    setPeople(people.map(p => (p._id === id ? res.data : p)));
    setEditId(null);
  }

  // Delete User
  async function remove(id) {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter(p => p._id !== id));
  }

  return (
    <div className="container mt-5">
      {/* Row for add users */}
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <h1>BIT Students - Add Students</h1>
          <hr />

          <form onSubmit={addPerson}>
            <input type='text' className='form-control mb-3' placeholder='Enter Name'
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} required />

            <input type='number' className='form-control mb-3' placeholder='Enter Age'
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })} required />

            <input type='email' className='form-control mb-3' placeholder='Enter Email'
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} required />

            <input type='text' className='form-control mb-3' placeholder='Enter Department'
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })} required />

            <input type='text' className='form-control mb-3' placeholder='Enter Phone'
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} required />

            <input type='text' className='form-control mb-3' placeholder='Enter Address'
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })} required />

            <input type='number' className='form-control mb-3' placeholder='Enter Year'
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })} required />

            <button className='btn btn-primary w-100'>Create</button>
          </form>
        </div>
      </div>

      {/* Row for list users */}
      <div className='row mt-5'>
        <div className='col'>
          <h3 className='mb-3'>Students List</h3>
          {people.length === 0 ? (
            <p>No students Found.</p>
          ) : (
            <table className='table table-bordered table-striped'>
              <thead className='table-dark'>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Year</th>
                  <th style={{ width: "200px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {people.map(p => (
                  <tr key={p._id}>
                    {editid === p._id ? (
                      <>
                        <td><input className='form-control' value={editform.name} onChange={(e) => setEditForm({ ...editform, name: e.target.value })} /></td>
                        <td><input className='form-control' value={editform.age} onChange={(e) => setEditForm({ ...editform, age: e.target.value })} /></td>
                        <td><input className='form-control' value={editform.email} onChange={(e) => setEditForm({ ...editform, email: e.target.value })} /></td>
                        <td><input className='form-control' value={editform.department} onChange={(e) => setEditForm({ ...editform, department: e.target.value })} /></td>
                        <td><input className='form-control' value={editform.phone} onChange={(e) => setEditForm({ ...editform, phone: e.target.value })} /></td>
                        <td><input className='form-control' value={editform.address} onChange={(e) => setEditForm({ ...editform, address: e.target.value })} /></td>
                        <td><input className='form-control' value={editform.year} onChange={(e) => setEditForm({ ...editform, year: e.target.value })} /></td>
                        <td>
                          <button className='btn btn-success me-2' onClick={() => saveEdit(p._id)}>Save</button>
                          <button className='btn btn-secondary' onClick={cancelEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.email}</td>
                        <td>{p.department}</td>
                        <td>{p.phone}</td>
                        <td>{p.address}</td>
                        <td>{p.year}</td>
                        <td>
                          <button className='btn btn-warning me-2' onClick={() => startEdit(p)}>Edit</button>
                          <button className='btn btn-danger' onClick={() => remove(p._id)}>Delete</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
