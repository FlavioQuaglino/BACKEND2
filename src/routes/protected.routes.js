import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { isAdmin } from "../middlewares/role.middleware.js";

const router = express.Router();

router.get("/profile", verifyJWT, (req, res) => {
  res.json({
    message: "Ruta protegida accedida correctamente",
    user: req.user,
  });
});

router.get("/admin", verifyJWT, isAdmin, (req, res) => {
  res.json({
    message: "Panel de administrador",
    user: req.user,
  });
});

router.get("/session", (req, res) => {
  res.json({
    message: "Estado de la sesion",
    sessionID: req.sessionID,
    session: req.session,
  });
});

export default router;