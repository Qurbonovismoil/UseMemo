import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  const url = "http://37.27.29.18:8001/api/categories";
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [editeName, setEditeName] = useState("");
  const [idx, setIdx] = useState(null);

  async function getUsers() {
    try {
      const { data } = await axios.get(url);
      setUsers(data.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteUser(id) {
    try {
      await axios.delete(`${url}?id=${id}`);
      getUsers();
    } catch (error) {
      console.log(error);
    }
  }

  async function addUser() {
    if (!name.trim()) return;
    try {
      await axios.post(url, { name });
      getUsers();
      setName("");
    } catch (error) {
      console.error(error);
    }
  }

  async function editeUser() {
    try {
      await axios.put(url, { id: idx, name: editeName });
      getUsers();
      setIdx(null);
      setEditeName("");
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="flex flex-col items-center gap-5 p-10">
      
      {/* ADD */}
      <div className="flex gap-5">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name..."
          className="p-3 border-2 rounded-xl"
        />
        <button onClick={addUser} className="border-2 p-3 rounded-xl">
          Add +
        </button>
      </div>

      {/* EDIT */}
      {idx && (
        <div className="flex gap-5">
          <input
            type="text"
            value={editeName}
            onChange={(e) => setEditeName(e.target.value)}
            className="p-3 border-2 rounded-xl"
          />
          <button onClick={editeUser} className="border-2 p-3">
            Save
          </button>
        </div>
      )}

      {/* LIST */}
      {users.map((item) => (
        <div key={item.id} className="border p-5 rounded-xl w-64">
          <p>{item.name}</p>

          <div className="flex gap-2 mt-2">
            <button
              onClick={() => deleteUser(item.id)}
              className="text-red-500 border px-2"
            >
              DEL
            </button>

            <button
              onClick={() => {
                setIdx(item.id);
                setEditeName(item.name);
              }}
              className="text-blue-500 border px-2"
            >
              EDIT
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;