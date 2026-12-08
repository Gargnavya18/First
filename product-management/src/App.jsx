
import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

    // 1. State variables
    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState("");

    // 2. API URL
    const API = "https://jsonplaceholder.typicode.com/posts";


    // 3. GET - Fetch Products
    const fetchProducts = async () => {
        try {
            const response = await axios.get(API);

            setProducts(response.data);

            setMessage("Products fetched successfully!");
        }
        catch (error) {
            setMessage("Error fetching products!");
        }
    };


    // 4. POST - Add Product
    const addProduct = async () => {
        try {
            const newProduct = {
                title: "Wireless Headphones",
                body: "Bluetooth headphones with noise cancellation"
            };

            const response = await axios.post(API, newProduct);

            setProducts([...products, response.data]);

            setMessage("Product added successfully!");
        }
        catch (error) {
            setMessage("Error adding product!");
        }
    };


    // 5. PUT - Update Product
    const updateProduct = async () => {
        try {
            const updatedProduct = {
                title: "Updated Laptop",
                body: "Laptop with 16GB RAM and 512GB SSD"
            };

            const response = await axios.put(API + "/1", updatedProduct);

            const updatedList = products.map((product) => {
                if (product.id === 1) {
                    return response.data;
                }
                else {
                    return product;
                }
            });

            setProducts(updatedList);

            setMessage("Product updated successfully!");
        }
        catch (error) {
            setMessage("Error updating product!");
        }
    };


    // 6. DELETE - Delete Product
    const deleteProduct = async () => {
        try {
            await axios.delete(API + "/1");

            const updatedList = products.filter((product) => {
                return product.id !== 1;
            });

            setProducts(updatedList);

            setMessage("Product deleted successfully!");
        }
        catch (error) {
            setMessage("Error deleting product!");
        }
    };


    // 7. UI - Display Products
    return (
        <div className="container">

            <h2>Product Management System</h2>

            <p className="subtitle">SAMPLE UI DESIGN</p>

            {/* Buttons */}

            <div className="buttons">

                <button className="fetch" onClick={fetchProducts}>
                    Fetch Products
                </button>

                <button className="add" onClick={addProduct}>
                    Add Product
                </button>

                <button className="update" onClick={updateProduct}>
                    Update Product
                </button>

                <button className="delete" onClick={deleteProduct}>
                    Delete Product
                </button>

            </div>


            {/* Success or Error Message */}

            <p className="message">
                {message}
            </p>


            {/* Product List */}

            <h3>Product List</h3>

            <div>

                {products.map((product) => (

                    <div className="product" key={product.id}>

                        <p>
                            <b>ID:</b> {product.id}
                        </p>

                        <p>
                            <b>Product Name:</b> {product.title}
                        </p>

                        <p>
                            <b>Description:</b> {product.body}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default App;
