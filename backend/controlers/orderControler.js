import Order from "../models/order.js";
import Product from "../models/Product.js";

export const createOrder= async (req, res) => {
    try{
        const {orderId,customerName, phoneNumber, items} = req.body;
        
        if (!customerName || !phoneNumber || !items || items.length === 0) {
            return res.status(400).json({message: "Customer name, phone number, and items are required"});
        }
        
        const processedItems = [];
        let totalOrderPrice = 0;
        
        for (const item of items) {
            const foundProduct = await Product.findById(item._id);
            
            if (!foundProduct) {
                return res.status(404).json({message:`Product ${item.name} not found`});
            }
            if (foundProduct.stock < item.quantity) {
                return res.status(400).json({message:`Low stock for ${item.name}`});
            }
            
            const itemTotal = foundProduct.price * item.quantity;
            processedItems.push({
                product: foundProduct._id,
                productName: foundProduct.name,
                price: foundProduct.price,
                quantity: item.quantity,
                totalPrice: itemTotal
            });
            
            totalOrderPrice += itemTotal;
            foundProduct.stock -= item.quantity;
            await foundProduct.save();
        }
        
        const newOrder = new Order({
            orderId,
            customerName,
            phoneNumber,
            items: processedItems,
            totalPrice: totalOrderPrice
        });
        
        await newOrder.save();
        res.status(201).json(newOrder);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

    export const getOrders = async (req,res)=>{
        try{
            const orders= await Order.find().populate("items.product");
            res.status(200).json(orders);
        }catch (error){
            res.status(500).json({message:error.message});
        }
    };

    export const deleteOrder=async (req,res)=>{
        try{
            const deletedOrder=await Order.findOneAndDelete({_id:req.params.id})

            if (!deletedOrder) {
                return res.status(404).json({ message: "Order not found" });
            }
            res.status(200).json({message:"order deleted"});
        }catch(error){
            res.status(500).json({message:error.message});
        }
    };
     export const countOrder=async (req,res)=>{
        try{
            const count= await Order.countDocuments()
            res.status(200).json({totalOrder:count});
        }catch(error){
            res.status(500).json({message:error.message});
        }
     }
     export const resetOrders =async (req,res)=>{
        try{
            await Order.deleteMany({});
            res.status(200).json({message:"All orders reset successfully"});
        }catch(error){
            res.status(500).json({message:error.message});
        }
     };

