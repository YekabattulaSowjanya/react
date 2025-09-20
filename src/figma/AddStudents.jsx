import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function AddStudents() {

  const [newStudent, setNewStudent] = useState({ name: "", college: "" })
  const navigate = useNavigate()

  const addData = async () => {
    if (!newStudent.name || !newStudent.college) return;
    try {
      await axios.post("http://localhost:5000/students", newStudent)
      setNewStudent({ name: "", college: "" })
      toast("Student details added succefully")
      navigate("/")
    } catch (e) {
      console.log("not post students", e)
    }
  }
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      flex: 1, justifyContent: "space-around", marginBottom: "15px", alignItems: "center"
    }}>
      <h1>Add students</h1>
      <input placeholder='enter student name'
        value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
        style={{ marginBottom: "15px" }} />
      <input placeholder='enter college' value={newStudent.college}
        onChange={(e) => setNewStudent({ ...newStudent, college: e.target.value })} />
      <button onClick={addData}>Add students</button>
    </div>
  )
}

export default AddStudents
