
// To creating fake json api by using static json data, below
// 1.npm install -g json-server
// 2. json-server --watch public/data.json --port 5000

import React, { useEffect, useState } from 'react'
import axios from 'axios'
function FakeJsonUrl() {
    const [students, setStudents] = useState([])
    const [newStudent, setNewStudent] = useState({ name: "", college: "" })

    useEffect(() => {
        const fetchData = async () => {
            try {
                let response = await axios.get('http://localhost:5000/students')
                setStudents(response.data);
                console.log(response.data)
            } catch (e) {
                console.log('not valid api', e)
            }
        }
        fetchData()
    }, [])

    const deleteData = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/students/${id}`)
            // await fetchData() // after click refresh that time only it will updated the list
            setStudents((prev) => prev.filter((s) => s.id !== id)) // Instants ui updates
        } catch (e) {
            console.log("invalid api", e)
        }
    }

    const updateData = async (id, updateUser) => {
        try {
            await axios.put(`http://localhost:5000/students/${id}`, updateUser)
            setStudents(students.map((s) => s.id === id ? { ...s, ...updateUser } : s))
            //setStudents((prev) => prev.map((s) => s.id === id ? { ...s, ...updateUser } : s))
            // setStudents((prev) =>
            //     prev.map((s) => (s.id === id ? updatedUser : s))
            // );
        } catch (e) {
            console.log("invalid put api", e)
        }
    }

    const createData = async () => {
        if (!newStudent.name || !newStudent.college) return;
        try {
            let response = await axios.post('http://localhost:5000/students', newStudent)
            // Immediately add new data to state to refresh UI
            setStudents(prev => [...prev, response.data])
            setNewStudent({ name: "", college: "" })
            fetchData()
            console.log(newStudent)
        } catch (e) {
            console.log("no data created", e)
        }
    }
    return (
        <div>
            <h1>Student details</h1>
            <input label="name"
                placeholder='name'
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
            />
            <input
                placeholder='college'
                value={newStudent.college}
                onChange={(e) => setNewStudent({ ...newStudent, college: e.target.value })}
            />
            <button onClick={createData}>Add Student</button>
            {students.map((s) =>
                <div key={s.id} style={{ border: "2px solid #ccc", padding: '20px', marginBottom: '10px' }}>
                    <h5>{s.name}</h5>
                    <p>College:{s.college}</p>
                    <button onClick={() => deleteData(s.id)}>Delete</button>
                    <button onClick={() => updateData(s.id, { ...s, college: "update successfully" })}>Update</button>
                </div>
            )}
        </div>
    )
}

export default FakeJsonUrl

