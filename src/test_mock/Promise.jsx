import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Promise() {
    let [user, setUser] = useState([])
    let [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/todos').then((res) => {
            setUser(res.data)
            setLoading(false)
        }).catch((err) => {
            err => console.log(err)
            setLoading(false)
        });
    })

    if (loading) return <p>Loading......</p>
    return (
        <div>
            <ul>
                {user.map((data) => (
                    <div>
                        <li>
                            {data.title} ({data.id})
                        </li>
                    </div>
                ))}
            </ul>
        </div>
    )
}

export default Promise
