import { Request, Response } from "express";
import Product from "../models/productModel";

// Crear producto
export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, description, price, category, stock, imageUrl } = req.body;

        const product = new Product({
            name,
            description,
            price,
            category,
            stock,
            imageUrl
        });

        await product.save();
        res.status(201).json({ 
            message: "Producto creado correctamente",
            product 
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error al crear producto", error });
    }
};

// Obtener todos los productos (con filtros opcionales)
export const getProducts = async (req: Request, res: Response) => {
    try {
        const { category, minPrice, maxPrice } = req.query;
        let filter: any = {};

        if (category) {
            filter.category = category;
        }

        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        const products = await Product.find(filter);
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener productos", error });
    }
};

// Obtener un producto por ID
export const getProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener producto", error });
    }
};

// Actualizar producto
export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const product = await Product.findByIdAndUpdate(
            id, 
            updates, 
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        res.status(200).json({ 
            message: "Producto actualizado correctamente",
            product 
        });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar producto", error });
    }
};

// Eliminar producto
export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        res.json({ message: "Producto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar producto", error });
    }
};