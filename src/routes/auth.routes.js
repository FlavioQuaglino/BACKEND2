import express from "express";
import passport from "passport";

import {
  registerUser,
  loginUser,
  logoutUser,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

router.get(
  "/github",
  passport.authenticate("github", {
    scope: ["user:email"],
  })
);

router.get(
  "/github/callback",
  passport.authenticate("github", {
    failureRedirect: "/api/v1/auth/github/fail",
  }),
  (req, res) => {
    res.json({
      message: "Login con GitHub correcto",
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  }
);

router.get("/github/fail", (req, res) => {
  res.status(401).json({
    message: "Error al autenticar con GitHub",
  });
});

export default router;