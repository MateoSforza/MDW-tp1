import express from "express";
import { authenticateJWT } from "../middleware/auth";
import { 
    createProduct, 
    getProducts, 
    getProduct, 
    updateProduct, 
    deleteProduct 
} from "../controllers/productController";
import { validateDto } from "../middleware/validate-dto";
import { CreateProductDto, UpdateProductDto } from "../dto/product.dto";

const router = express.Router();

// Proteger todas las rutas de productos con autenticación
router.use(authenticateJWT);

// CRUD de productos
router.post("/", validateDto(CreateProductDto), createProduct);
router.get("/", getProducts);
router.get("/:id", getProduct);
router.put("/:id", validateDto(UpdateProductDto), updateProduct);
router.delete("/:id", deleteProduct);

export default router;