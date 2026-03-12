import Product from "../models/Product.js";
import express from "express";
const app = express();

export const createProduct= async (req,res)=> {
    try{
        const { name, price, stock, category } = req.body;

         if (!name || !price || !stock) {
  return res.status(400).json({ message: "Required fields missing" });
}
        const newProduct = new Product ({
            name,
            price,
            stock,
            category
        });

        const savedProduct = await newProduct.save();

        res.status(201).json(savedProduct);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

export const getProducts=async (req,res)=>{
    try{
        const {name}=req.query;
        let filter={};
        if(name){
            filter.name={$regex:name, $options:"i"};
        }
        const products =await Product.find(filter);
        res.status(200).json(products);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

export const getProductById=async (req,res)=>{
    try{
        const product=await Product.findById(req.params.id);
        if(!product){
            return res.status(404).json({message:"Product not found"});
        }
        res.status(200).json(product);
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

export const updateProduct = async (req,res)=>{
    try{
        const updatedProduct= await Product.findOneAndUpdate(
            {_id:req.params.id},
            req.body,
            {new:true}
        );
        if(!updatedProduct){
            return res.status(404).json({message:"Product not found"});
        }
        res.status(200).json(updatedProduct);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

export const deleteProduct= async(req,res)=>{
    try{
        const deletedProduct=await Product.findOneAndDelete(
            {_id: req.params.id}
        )
        if(!deletedProduct){
            return res.status(404).json({message:"Product not found"});
        }
        res.status(200).json({message:"Product deleted successfully"});
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

export const countProduct=async (req,res)=>{
    try{
        const count=await Product.countDocuments()
        res.status(200).json({totalProduct:count});
    }catch(error){
        res.status(500).json({message:error.message});
    }
};