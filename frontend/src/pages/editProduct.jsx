import {useState,useEffect} from "react";
import axios from "axios";
import {useParams, useNavigate} from "react-router-dom";

function EditProduct(){
    const{id}=useParams();
    const navigate =useNavigate();

    const [product,setProduct]=useState({
        name:"",
        price:"",
        stock:""
     });
    
    useEffect(()=>{
        const fetchProduct=async()=>{
                const res=await axios.get(`http://localhost:5000/api/products/${id}`);
                console.log(res.data);
                setProduct(res.data);
        };
        fetchProduct();
    },[id]);

    const handleSubmit=async(e)=>{
        e.preventDefault();

        try{
            await axios.put(`http://localhost:5000/api/products/${id}`,
                product);
            navigate("/products");
        }catch(error){
            console.log(error);
        }
    };

    const handleCancel=()=>{
        navigate("/products");
    };

    return(
        <div className="container border border-dark rounded-4">
            <h2>Edit Product</h2>
            <form  onSubmit={handleSubmit}>
                <input className="mb-2"
                type="text"
                placeholder="Product Name"
                value={product.name}
                onChange={(e)=>setProduct({...product, name: e.target.value})}/>
                <br/>
                 <input className="mb-2"
                 type="number"
          placeholder="Price"
          value={product.price }
          onChange={(e) => setProduct({...product, price: e.target.value})}/>

        <br/>

         <input className="mb-3"
          type="number"
          placeholder="Stock"
          value={product.stock}
          onChange={(e) => setProduct({...product, stock: e.target.value})}/>
          
        <br/>
         <button className="btn btn-secondary btn-sm mb-3 me-2" type="button" onClick={handleCancel}>Cancel</button>
        <button className=" btn btn-warning mb-3 btn-sm" type="submit"> Update product </button>
            </form>
        </div>
                 
          
    )
}
export default EditProduct;