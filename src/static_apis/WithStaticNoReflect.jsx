import { useState, useEffect } from "react";
import userData from "./data.json";

const StaticWithDataApi = () => {
  const [user, setUser] = useState([]);

  // Load from localStorage or from JSON
  useEffect(() => {
    const saved = localStorage.getItem("users");
    if (saved) {
      setUser(JSON.parse(saved));
    } else {
      setUser(userData);
      localStorage.setItem("users", JSON.stringify(userData));
    }
  }, []);

  const saveToStorage = (newUsers) => {
    setUser(newUsers);
    localStorage.setItem("users", JSON.stringify(newUsers));
  };

  const deleteUser = (id) => {
    const newUsers = user.filter((u) => u.id !== id);
    saveToStorage(newUsers);
  };

  const updateUser = (id, updatedUser) => {
    const newUsers = user.map((u) =>
      u.id === id ? { ...u, ...updatedUser } : u
    );
    saveToStorage(newUsers);
  };

  return (
    <div>
      <h1>User Info</h1>
      {user.map((data) => (
        <div key={data.id} style={{ border: "2px solid #ccc", margin: "10px", padding: "10px" }}>
          <h5>{data.name} ({data.age})</h5>
          <p>{data.bloodType}</p>
          <p>Company: {data.company}</p>
          <button onClick={() => deleteUser(data.id)}>Delete</button>
          <button onClick={() => updateUser(data.id, { company: "updated" })} style={{ marginLeft: "10px" }}>Update</button>
        </div>
      ))}
    </div>
  );
};

export default StaticWithDataApi;
