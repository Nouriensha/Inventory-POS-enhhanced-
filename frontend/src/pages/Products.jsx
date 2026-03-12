import {useEffect, useState} from "react";
import axios from "axios";
import ProductForm from "../components/ProductForm";
import {useNavigate} from "react-router-dom";
import EditProduct from "./editProduct";

function Products(){
   const [products,setProducts]=useState([]);
   const [showForm,setShowForm] = useState(false);
   const navigate = useNavigate();

   

   useEffect(()=>{
    const fetchProducts = async()=>{
      try{
        const response=await axios.get("http://localhost:5000/api/products");
        setProducts(response.data);
      }catch(error){
        console.log(error);
      }
    };
    fetchProducts();
   },[]);


    const removeProduct =async(id)=>{
      try{
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        setProducts(
          products.filter(p=>p._id !== id)
        );
      }catch(error){
        console.log(error);
      }
    };
   
  return (
    <div className="container border border-dark rounded-4">
      <div>
        <button className="btn btn-success rounded-2 px-5 mt-3 mb-3" onClick={()=>setShowForm(true)}>Add Product</button>
      </div>
      {showForm && <ProductForm onProductAdded={(newProduct) => setProducts([...products, newProduct])} onClose={() => setShowForm(false)} />}
      <div className="border border-dark p-3 rounded-4 mb-4 w-100">
        <table className="table table-bordered table-responsive ">
          <thead>
            <tr>
            <th>S.no</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Edit</th>
            <th>Delete</th>
            </tr>
          </thead>
          <tbody>
        {products?.map((product,index) => (
          <tr key={product._id}>
            <td>{index +1}</td>
            <td>{product.name}</td>
            <td>{product.price}</td>
            <td>{product.stock}</td>
            <td><button className="container-fluid btn btn-primary btn-sm px-3" onClick={()=>navigate(`/products/edit/${product._id}`)}>Edit</button></td>
            <td><button className="container-fluid btn btn-danger btn-sm px-2" onClick={() => removeProduct(product._id)}>Delete</button></td>
            </tr>
        ))}
      </tbody>

        </table>

      </div>
     
    </div>
  );
}

export default Products;
