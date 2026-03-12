import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({

    customerName:{
        type:String,
        required:true
    },
    phoneNumber:{
        type:Number,
        required:true
    },
    orderDate:{
        type:Date,
        default:Date.now
    },
     totalPrice:{
                type:Number,
                required:true
            },
    items:[
        {
            product:{
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },
            productName:{
                type:String,
                required:true
            },
            price:{
                type:Number,
                required:true
            },
            quantity:{
                type:Number,
                required:true
            },
            totalPrice:{
                type:Number,
                required:true
            }
        }
    ]
    
});

const order= mongoose.model("Order",orderSchema);
export default order;