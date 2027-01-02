import express from "express";
import { Authenticate } from "../middleware/Authenticate.middleware.js";
import { getMessageController, SendMsgController, userConversationController } from "../controllers/msg.controller.js";
import { messageValidator } from "../validators/msg.validator.js";
const router = express.Router();


router.get("/conversation", Authenticate, userConversationController);

router.get("/:id", Authenticate, getMessageController);
router.post("/send/:id", Authenticate, messageValidator, SendMsgController);

export default router;
