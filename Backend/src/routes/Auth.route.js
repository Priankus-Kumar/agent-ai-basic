import express from "express";
import {
  Getmecontroller,
  Logincontroller,
  Logoutcontroller,
  Refreshcontroller,
  Registercontroller,
} from "../controllers/auth.controller.js";
import {
  loginValidator,
  registerValidator,
} from "../validators/Auth.validator.js";
import { Authenticate } from "../middleware/Authenticate.middleware.js";
const router = express.Router();

router.post("/register", registerValidator, Registercontroller);
router.post("/login", loginValidator, Logincontroller);
router.post("/logout", Logoutcontroller);
router.get("/getme",Authenticate, Getmecontroller);
router.get("/refresh", Refreshcontroller);

export default router;
