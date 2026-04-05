import { Router } from "express";
import * as recordController from "./record.controller";
import { authenticate } from "../../middleware/auth";
import { authorize } from "../../middleware/authorize";
import { validate } from "../../middleware/validate";
import { createRecordSchema, updateRecordSchema } from "./record.schema";
import { Role } from "../../types";

const router = Router();

// Protect all routes with authentication
router.use(authenticate);

// List and get specific records - allowed by all roles
router.get("/", recordController.getRecords);
router.get("/:id", recordController.getRecordById);

// Create, Update, Delete - allowed ONLY by ADMIN
router.post(
  "/",
  authorize(Role.ADMIN),
  validate(createRecordSchema),
  recordController.createRecord
);

router.patch(
  "/:id",
  authorize(Role.ADMIN),
  validate(updateRecordSchema),
  recordController.updateRecord
);

router.delete("/:id", authorize(Role.ADMIN), recordController.deleteRecord);

export default router;
