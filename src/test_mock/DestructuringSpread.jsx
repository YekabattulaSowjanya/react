import React, { useState } from 'react'
// reusuable components
const Button = ({ label, ...rest }) => (
    <button {...rest}>{label}</button>
)

const Card = ({ title, children, ...rest }) => (
    <div style={{ border: "2px solid #ccc", padding: '20px', ...rest.style }}>
        <h1>{title}</h1>
        {children}
    </div>
)

function DestructuringSpread() {
    const [user, setUser] = useState({ name: "sowjanya", age: 25 })
    // Destructuring
    const { name, age } = user

    const increment = () => {
        setUser(prev => ({ ...prev, age: prev.age + 1 }))
    }
    return (
        <div>
            <Card title="user details" style={{ backgroundColor: 'pink', padding: '20px' }}>
                <h4>{name}</h4>
                <h4>Age:{age}</h4>
                <Button label="increment" onClick={increment} />
            </Card>
        </div>
    )
}

export default DestructuringSpread
