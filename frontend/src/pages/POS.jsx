import {useState,useEffect} from "react";
import axios from "axios";

function POS(){
  const [customerName,setCustomerName]=useState("");
  const [phoneNumber,setPhoneNumber]=useState("");
  const [products,setProducts]=useState([]);
  const [cart,setCart]=useState([]);

  useEffect(()=>{
    const fetchProducts = async()=>{
      try{
        const res= await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      }catch(error){
        console.log(error);
      }
    };
    fetchProducts();
  },[]);

  //used Chatgpt from line 20 to line 35 for addToCart function
  const addToCart = (product) => {
    const existingProduct = cart.find(item => item._id === product._id);

    if(existingProduct){
      setCart(
        cart.map(item => item._id === product._id
            ? { ...item, quantity: item.quantity +1 } : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);

    }

  };
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const increaseQuantity =(id)=>{
    setCart(
      cart.map(item => item._id === id
        ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity =(id)=>{
    setCart(
      cart.map(item => item._id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 } : item
      )
    )
  }

  const removeCartItem=(id=>{
    setCart(
      cart.filter(item=>item._id !== id)
    );
  });

   async function createOrder() {
      try {
        if (!customerName.trim()) {
          alert("Please enter customer name");
          return;
        }
        if (!phoneNumber || phoneNumber.toString().length < 10) {
          alert("Please enter a valid phone number (at least 10 digits)");
          return;
        }
        if (cart.length === 0) {
          alert("Please add items to cart before checkout");
          return;
        }

        await axios.post("http://localhost:5000/api/orders", {
          customerName,
          phoneNumber: parseInt(phoneNumber),
          items: cart
        });
        
        setCustomerName("");
        setPhoneNumber("");
        setCart([]);
        alert("Order Placed Successfully");
      } catch (error) {
        console.error(error);
        alert("Error creating order: " + (error.response?.data?.message || error.message));
      }
    }

  return (
    <div className="container border border-dark rounded-4 ">
      <h4 className="mt-3">Products</h4>
      <table className="table table-bordered ">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Product</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Add</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={product._id}>
              <td>{index + 1}</td>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.stock}</td>
              <td>
                <button
                  className="btn-sm btn btn-success "
                  onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>Cart</h4>
      <input type="text" placeholder="Customer Name" className="mb-2" 
        value={customerName} onChange={(e) => setCustomerName(e.target.value)}/>
      <input type="number" placeholder="Phone Number" className="mb-3"
        value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)}/>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
          </tr>
        </thead>
        
        <tbody>
          {cart.map((item, index) => (
            <tr key={item._id}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>₹{item.price}</td>
              <td>{item.quantity}</td>
              <td>₹{item.price * item.quantity}</td>
              <td>
                <div class="d-flex align-items-center">
                <button className="btn btn-sm btn-secondary"
                onClick={() => decreaseQuantity(item._id)}> - </button>
                <span className="mx-2">{item.quantity}</span>

                <button className="btn btn-sm btn-secondary"
                onClick={() => increaseQuantity(item._id)}> + </button>
  
                  <button className="btn btn-danger w-50 btn-sm ms-auto me-2"onClick={()=>removeCartItem(item._id)}>Remove item</button>
                  
                  </div>
                </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total Bill: ₹{totalPrice}</h3>
      <div className=" me-2 mb-3">
        <button className="btn btn-primary" onClick={createOrder}>Checkout</button>
      </div>

    </div>

  );

}
export default POS;