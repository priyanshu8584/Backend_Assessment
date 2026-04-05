import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "../../types";
import * as recordService from "./record.service";
import { CreateRecordInput, UpdateRecordInput, FilterRecordsInput } from "./record.schema";
import { ApiResponse } from "../../utils/ApiResponse";

export const createRecord = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const data = req.body as CreateRecordInput;
    // If a userId is passed in the body, use that. Otherwise fallback to the authenticated user's ID.
    const targetUserId = data.userId || req.user!.userId;

    const record = await recordService.createRecord(data, targetUserId);
    
    // ApiResponse usually defaults to 200, so we send the response with status 201 manually if needed, or if ApiResponse allows setting status. The user's code just says res.status(...).json(response);
    const response = ApiResponse.ok(record, "Record created successfully");
    res.status(201).json(response);
  } catch (error) {
    next(error);
  }
};

export const getRecords = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const query = req.query as any;
    
    const filters: FilterRecordsInput = {
      startDate: query.startDate,
      endDate: query.endDate,
      type: query.type,
      category: query.category,
    };

    const records = await recordService.getRecords(filters);
    const response = ApiResponse.ok(records, "Records retrieved successfully");
    res.status(response.statusCode).json(response);
  } catch (error) {
    next(error);
  }
};

export const getRecordById = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id as string;
    const record = await recordService.getRecordById(id);
    const response = ApiResponse.ok(record, "Record retrieved successfully");
    res.status(response.statusCode).json(response);
  } catch (error) {
    next(error);
  }
};

export const updateRecord = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id as string;
    const data = req.body as UpdateRecordInput;

    const updated = await recordService.updateRecord(id, data);
    const response = ApiResponse.ok(updated, "Record updated successfully");
    res.status(response.statusCode).json(response);
  } catch (error) {
    next(error);
  }
};

export const deleteRecord = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id as string;
    await recordService.deleteRecord(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
