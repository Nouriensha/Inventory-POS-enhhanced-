import React from "react";
import {useEffect,useState} from "react";
import axios from"axios";

function Dashboard() {
  const [productCount,setProductCount]=useState(0);
  const[orderCount,setOrderCount]=useState(0);
  const [products, setProducts]=useState([]);
  const [orders, setOrders]=useState([]);

  useEffect (() =>{
    const fetchDashboard= async()=>{
      try{
        const productResponse = await axios.get("http://localhost:5000/api/products/count");
        const orderResponse = await axios.get("http://localhost:5000/api/orders/count");
        const productList= await axios.get("http://localhost:5000/api/products");
        const ordersList =await axios.get("http://localhost:5000/api/orders");

        setProductCount(productResponse.data.totalProduct);
        setOrderCount(orderResponse.data.totalOrder);
        setProducts(productList.data);
        setOrders(ordersList.data);

      }catch(error){
        console.log(error);
      }
    };
    
    fetchDashboard();
  },[]);

   const resetOrders =async()=>{
      try{
          await axios.delete("http://localhost:5000/api/orders/reset");
        setOrders([]);
        setOrderCount(0);
        alert("All orders have been reset");
      }catch(error){
        console.log(error);
        alert("Error resetting orders");
      }
    };

  return (
    <div className="container px-4 text-center mb-3" >
  <div className="row gx-5 mb-3">
    <div className="col">
      <div className="p-3 border border-dark rounded-pill"><h2>Total Products:{productCount}</h2></div>
    </div>
    <div className="col">
      <div className="p-3 border border-dark rounded-pill"><h2>Total Orders:{orderCount}</h2></div>
    </div>
  </div>

  <div className="d-flex justify-content-center gap-5 ">
  <div className="border border-dark p-3 rounded-4 mb-2 w-50">
    <h3>Products</h3>
    <table className="table table-bordered table-responsive">
      <thead>
        <tr>
          <th>S.no</th>
          <th>Name</th>
          <th>Price</th>
          <th>Stock</th>
        </tr>
      </thead>
      <tbody>
        {products?.map((product,index) => (
          <tr key={product._id}>
            <td>{index +1}</td>
            <td>{product.name}</td>
            <td>{product.price}</td>
            <td>{product.stock}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>


  <div className="border border-dark p-3 rounded-4 mb-2 w-50">
    <h3>Orders</h3>
    {orders.length === 0 ? (
      <p>No orders yet</p>
    ) : (
      orders.map((order, orderIndex) => (
        <div key={order._id} className="border p-3 mb-3 rounded">
          <h5>ORD.no: {orderIndex + 1} | Customer Name: {order.customerName}</h5>
          <p>Ph.no: {order.phoneNumber} | Date: {new Date(order.orderDate).toLocaleDateString()} | total:{order.totalPrice}</p>
          
          <table className="table table-bordered table-responsive">
            <thead>
              <tr>
                <th>S.no</th>
                <th>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items?.map((item,index) => (
                <tr key={index}>
                  <td>{index +1}</td>
                  <td>{item.productName}</td>
                  <td>{item.price}</td>
                  <td>{item.quantity}</td>
                  <td>{item.totalPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))
    )}
    <button className="btn btn-danger" onClick={resetOrders}>Reset Orders</button>
  </div>

  </div>
  </div>

  );
}

export default Dashboard;
