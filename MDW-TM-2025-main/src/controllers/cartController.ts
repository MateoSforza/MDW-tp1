import { Request, Response } from "express";
import Cart from "../models/cartModel";
import Product from "../models/productModel";

// Obtener el carrito del usuario autenticado
export const getCart = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;

        let cart = await Cart.findOne({ user: userId }).populate('items.product');

        if (!cart) {
            // Si no existe carrito, crear uno vacío
            cart = new Cart({ user: userId, items: [] });
            await cart.save();
        }

        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener carrito", error });
    }
};

// Agregar producto al carrito
export const addToCart = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const { productId, quantity } = req.body;

        // Verificar que el producto existe
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        // Verificar stock disponible
        if (product.stock < quantity) {
            return res.status(400).json({ 
                message: "Stock insuficiente", 
                available: product.stock 
            });
        }

        // Buscar o crear carrito
        let cart = await Cart.findOne({ user: userId });
        
        if (!cart) {
            cart = new Cart({ user: userId, items: [] });
        }

        // Verificar si el producto ya está en el carrito
        const existingItemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (existingItemIndex > -1) {
            // Si ya existe, actualizar cantidad
            const newQuantity = cart.items[existingItemIndex].quantity + quantity;
            
            if (product.stock < newQuantity) {
                return res.status(400).json({ 
                    message: "Stock insuficiente para la cantidad solicitada", 
                    available: product.stock 
                });
            }
            
            cart.items[existingItemIndex].quantity = newQuantity;
        } else {
            // Si no existe, agregarlo
            cart.items.push({ product: productId, quantity } as any);
        }

        await cart.save();
        await cart.populate('items.product');

        res.status(200).json({ 
            message: "Producto agregado al carrito",
            cart 
        });
    } catch (error) {
        res.status(500).json({ message: "Error al agregar producto al carrito", error });
    }
};

// Actualizar cantidad de un producto en el carrito
export const updateCartItem = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const { productId } = req.params;
        const { quantity } = req.body;

        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({ message: "Carrito no encontrado" });
        }

        // Buscar el item en el carrito
        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (itemIndex === -1) {
            return res.status(404).json({ message: "Producto no encontrado en el carrito" });
        }

        // Verificar stock
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        if (product.stock < quantity) {
            return res.status(400).json({ 
                message: "Stock insuficiente", 
                available: product.stock 
            });
        }

        // Actualizar cantidad
        cart.items[itemIndex].quantity = quantity;
        await cart.save();
        await cart.populate('items.product');

        res.status(200).json({ 
            message: "Cantidad actualizada",
            cart 
        });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar item del carrito", error });
    }
};

// Eliminar un producto del carrito
export const removeFromCart = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const { productId } = req.params;

        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({ message: "Carrito no encontrado" });
        }

        // Encontrar el índice del item a eliminar
        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (itemIndex === -1) {
            return res.status(404).json({ message: "Producto no encontrado en el carrito" });
        }

        // Remover el item usando splice
        cart.items.splice(itemIndex, 1);

        await cart.save();
        await cart.populate('items.product');

        res.status(200).json({ 
            message: "Producto eliminado del carrito",
            cart 
        });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar producto del carrito", error });
    }
};

// Vaciar el carrito
export const clearCart = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;

        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({ message: "Carrito no encontrado" });
        }

        // Vaciar todos los items usando splice
        cart.items.splice(0, cart.items.length);
        await cart.save();

        res.status(200).json({ 
            message: "Carrito vaciado correctamente",
            cart 
        });
    } catch (error) {
        res.status(500).json({ message: "Error al vaciar carrito", error });
    }
};
