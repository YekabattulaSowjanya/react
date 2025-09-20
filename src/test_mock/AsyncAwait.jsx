import axios from 'axios'
import React, { useEffect, useState } from 'react'

function AsyncAwait() {
    let [users, setUsers] = useState([])

    useEffect(() => {
        let fetchUser = async () => {
            try {
                let response = await axios.get('https://jsonplaceholder.typicode.com/users');
                setUsers(response.data)
            } catch (e) {
                e => console.log('not valid')
            }
        }
        fetchUser()
    }, [])
    return (
        <div>
            <h1>data fetching</h1>
            <ul> {users.map((data) => (
                <li>{data.name}</li>
            ))}
            </ul>
        </div>
    )
}

export default AsyncAwait
