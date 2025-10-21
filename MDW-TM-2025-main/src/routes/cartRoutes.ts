import express from "express";
import { authenticateJWT } from "../middleware/auth";
import { 
    getCart, 
    addToCart, 
    updateCartItem, 
    removeFromCart, 
    clearCart 
} from "../controllers/cartController";
import { validateDto } from "../middleware/validate-dto";
import { AddToCartDto, UpdateCartItemDto } from "../dto/cart.dto";

const router = express.Router();

// Proteger todas las rutas del carrito con autenticación
router.use(authenticateJWT);

// Rutas del carrito
router.get("/", getCart);
router.post("/add", validateDto(AddToCartDto), addToCart);
router.put("/item/:productId", validateDto(UpdateCartItemDto), updateCartItem);
router.delete("/item/:productId", removeFromCart);
router.delete("/clear", clearCart);

export default router;
