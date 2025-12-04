import { Router } from "express";
import { 
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/users.controller.js";

const router = Router();

// Obtener todos los usuarios
router.get("/", getUsers);

// Obtener un usuario por ID
router.get("/:id", getUserById);

// Crear usuario
router.post("/", createUser);

// Actualizar usuario
router.put("/:id", updateUser);

// Eliminar usuario
router.delete("/:id", deleteUser);

export default router;
