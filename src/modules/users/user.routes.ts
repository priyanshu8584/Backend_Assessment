import { Router } from "express";
import { userController } from "./user.controller";
import { authenticate } from "../../middleware/auth";
import { authorize } from "../../middleware/authorize";
import { validate } from "../../middleware/validate";
import { updateRoleSchema, updateStatusSchema } from "./user.schema";
import { Role } from "../../types";

const router = Router();

// All user management routes require authentication + ADMIN role
router.use(authenticate, authorize(Role.ADMIN));

router.get("/", userController.getAll);
router.get("/:id", userController.getById);
router.patch("/:id/role", validate(updateRoleSchema), userController.updateRole);
router.patch("/:id/status", validate(updateStatusSchema), userController.updateStatus);
router.delete("/:id", userController.deleteUser);

export default router;
