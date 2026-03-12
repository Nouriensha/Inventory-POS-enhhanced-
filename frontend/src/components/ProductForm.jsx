import React,{useState} from "react";
import axios from "axios";

function ProductForm({onProductAdded, onClose}){
    const [name,setName]=useState("");
    const [price,setPrice]=useState("");
    const [stock,setStock]=useState("");
    const [category,setCategory]=useState("");

    const handleSubmit=async(e)=>{
        e.preventDefault();
        const newProduct={
            name,
            price,
            stock,
            category
        };
        try{
            const response = await axios.post("http://localhost:5000/api/products",newProduct);
            onProductAdded(response.data)
            setName("");
            setPrice("");
            setStock("");
            setCategory("");
        }catch(error){
            console.log(error);
        }
    };
    return(
        <div className="container border border-dark rounded-4 p-3 mb-3">
        <form onSubmit={handleSubmit}>
            <input type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}/>

            <input type="number"
            placeholder="Price"
            value={price}
            onChange={(e)=>setPrice(e.target.value)}/>

            <input type="number"
            placeholder="Stock"
            value={stock}
            onChange={(e)=>setStock(e.target.value)}/>

            <input type="text"
            placeholder="Category"
            value={category}
            onChange={(e)=>setCategory(e.target.value)}/>

            <div className="mt-3 gap-2 d-flex justify-content-end">
            <button className="btn btn-success " type="submit">Submit Product</button>
            <button className="btn btn-secondary" type="button" onClick={onClose}>Cancel</button>
            </div>
        </form>
        </div>
    );
}
export default ProductForm;