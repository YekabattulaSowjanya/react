import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AddStudents from './AddStudents'
import { Navigate, useNavigate } from 'react-router-dom'
import {toast} from 'react-toastify'

function Assignment() {

    const [students, setStudents] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await axios.get('http://localhost:5000/students')
                setStudents(response.data)
                console(response.data)
            } catch (e) {
                console.log("not valid response", e)
            }
        }
        fetchStudents()
    }, [])

    const notify = () =>{toast('deleted successfully')}
    //delete
    const deleteStudents = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/students/${id}`)
            setStudents(students.filter((s) => s.id !== id))
            notify()
        } catch (e) {
            console.log("not deleted student", e)
        }
    }

    const updateStudents = async (id, updateData) => {
        try {
            await axios.put(`http://localhost:5000/students/${id}`, updateData)
            setStudents(students.map((s) => s.id === id ? { ...s.id, ...updateData } : s))
            toast("Updated sucessfully")
        } catch (e) {
            console.log("not updated", e)
        }
    }

    return (
        <div style={style.app_container}>
            <aside style={style.aside}>
                <h2 style={{ marginBottom: "20px" }}>Project-Todo</h2>
                <ul style={{ listStyle: 'none', padding: "0" }}>
                    <li style={{ ...style.li, ...style.active }}><i className='fas fa-cog'></i>My Day</li>
                    <li style={style.li}><i className='fas fa-star'></i>Important</li>
                    <li style={style.li}><i className='fas fa-briefcase'></i>Tasks</li>

                </ul>
            </aside>
            <main style={style.main}>
                <div style={style.header}>
                    <h1>My Day</h1>
                    <p>Today</p>
                </div>
                {students.map((s) =>
                    <div style={style.div} key={s.id}>
                        <div>
                            <input type='checkbox'
                                checked={true}
                                onChange={s.id}
                            />
                            <span>{s.name}</span>
                        </div>
                        <div style={style.iconButtonGroup}>
                            <button style={{ ...style.iconButton, ...style.eye }}><i className='fas fa-eye'></i></button>
                            <button
                                onClick={() => updateStudents(s.id, { name: "updated" })}
                                style={{ ...style.iconButton, ...style.pen }}>
                                <i className='fas fa-pen'></i></button>
                            <button onClick={() => deleteStudents(s.id)}
                                style={{ ...style.iconButton, ...style.trash }}
                            ><i className='fas fa-trash'></i></button>
                        </div>

                    </div>
                )}
                <button onClick={() => navigate("/home")}
                style={{...style.iconButton, ...style.add}}><i className='fas fa-add'></i></button>
            </main>

        </div>
    )
}

export default Assignment

const style = {
    app_container: {
        display: "flex",
        height: "100vh",
    },
    aside: {
        width: "200px",
        background: "#fff",
        padding: "20px",
        boxShadow: " 2px 0 5px rgba(0,0,0,0.05)"
    },
    li: {
        marginBottom: '15px',
        cursor: "pointer",
        color: "#444",
        padding: "10px"
    },

    active: {
        background: "#e0f4ea",
        borderRadius: "10px",
        color: "#34a853",
    },
    main: {
        padding: "15px",
        flex: 1
    },
    header: {
        background: 'linear-gradient(to right, #60c657, #35aee2)',
        padding: '20px',
        borderRadius: '10px',
        color: 'white',
        width: "100%",
        marginBottom: "20px"
    },
    div: {
        width: "100%",
        background: "white",
        borderRadius: "10px",
        padding: "15px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "10px",
        boxShadow: " 0 2px 5px rgba(0,0,0,0.5)"
    },
    iconButtonGroup: {
        display: "flex",
        gap: "10px"
    },
    iconButton: {
        color: "white",
        border: "none",
        borderRadius: "50%",
        width: "35px",
        height: "35px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontSize: "14px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        transition: "background 0.2s ease"
    },
    eye: {
        backgroundColor: "green"
    },
    pen: {
        backgroundColor: "#555"
    },
    trash: {
        backgroundColor: "red"
    },
    add:{
        backgroundColor: "green",
        cursor:"pointer",
        position:"fixed",
        bottom:"30px",
        right:"30px"
    }
 }