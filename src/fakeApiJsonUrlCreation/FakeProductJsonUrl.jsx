import axios from 'axios'
import React, { useEffect, useState } from 'react'

function FakeProductJsonUrl() {
    let [products, setProducts] = useState([])
    let [newProduct, setNewProduct] = useState({ title: "", type: "", cost: "" })

    useEffect(() => {
        const fetchData = async () => {
            try {
                let response = await axios.get('http://localhost:3000/products')
                setProducts(response.data)
                console.log(response.data)
            } catch (e) {
                console.log("no fetch data", e)
            }
        }
        fetchData()
    }, [])

    const deleteData = async (id) => {
        try {
            await axios.delete(`http://localhost:3000/products/${id}`)
            setProducts(prev => prev.filter((s) => s.id !== id))
        } catch (e) {
            console.log('data not deleted', e)
        }
    }
    const updateData = async (id, updateProducts) => {
        try {
            await axios.put(`http://localhost:3000/products/${id}`, updateProducts)
            setProducts(products.map((p) => p.id === id ? { ...p, ...updateProducts } : p))
        } catch (e) {
            console.log("not updated products", e)
        }
    }
    const addData = async () => {
        if (!newProduct.title || !newProduct.cost || !newProduct.type) return
        try {
            let res = await axios.post('http://localhost:3000/products', newProduct)
            setProducts(prev => [...prev, res.data])
            setNewProduct({ title: "", type: "", cost: 0 })
            fetchData()
        } catch (e) {
            console.log('not product added', e)
        }
    }

    return (
        <div>
            <h1> Products List</h1>
            <input
                placeholder='title'
                value={newProduct.title}
                onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
            />
            <input
                placeholder='type'
                value={newProduct.type}
                onChange={(e) => setNewProduct({ ...newProduct, type: e.target.value })}
            />
            <input
                placeholder='cost'
                value={newProduct.cost}
                onChange={(e) => setNewProduct({ ...newProduct, cost: e.target.value })}
            />
            <button onClick={addData}>Add Products</button>
            {products.map((p) =>
                <div key={p.id} style={{ border: "2px solid #ccc", padding: "20px" }}>
                    <h5>{p.title}</h5>
                    <p>{p.type}({p.cost})</p>
                    <button onClick={() => deleteData(p.id)}>Delete</button>
                    <button onClick={() => updateData(p.id, { ...p, cost: "updated done" })}>Update</button>
                </div>
            )}
        </div>
    )
}

export default FakeProductJsonUrl
