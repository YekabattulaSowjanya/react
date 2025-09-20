import { useState } from "react"
import userData from "./data.json"

const StaticDataApi = () => {
    const [user, setUser] = useState(userData)

    const deleteUser = (id) => {
        let newUsers = user.filter((u) => u.id !== id)
        setUser(newUsers)
    }

    const updateUser = (id, updatedUser) => {
        let newUser = user.map((u) => u.id === id ? { ...u, ...updatedUser } : u)
        setUser(newUser);
    }

    return (
        <div>
            <h1>User Info</h1>
            {user.map((data) => (
                <div key={user.id}
                    style={{
                        border: "2px solid #ccc",
                        margin: '10px 10px',
                        padding: '10px',
                        borderRadius: '5px'
                    }}>
                    <h5>{data.name} ({data.age})</h5>
                    <p>{data.bloodType}</p>
                    <p>company: {data.company}</p>
                    <button onClick={() => deleteUser(data.id)}>Delete</button>
                    <button onClick={() => updateUser(data.id, { company: "updated" })}
                        style={{ marginLeft: "20px", border: "2px solid black" }}>
                        Update</button>
                </div>

            ))}

        </div>
    )
}

export default StaticDataApi