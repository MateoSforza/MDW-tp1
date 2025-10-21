import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true }, // clave única
    password: { type: String, required: true, select: false }, // contraseña hasheada, no devolver por defecto
    age: { type: Number }
});

export default mongoose.model("User", userSchema);