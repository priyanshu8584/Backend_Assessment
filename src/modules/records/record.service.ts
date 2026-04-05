import prisma from "../../config/database";
import { CreateRecordInput, UpdateRecordInput, FilterRecordsInput } from "./record.schema";
import { ApiError } from "../../utils/ApiError";
import { Prisma } from "@prisma/client";

export const createRecord = async (data: CreateRecordInput, userId: string) => {
  return await prisma.record.create({
    data: {
      amount: data.amount,
      type: data.type,
      category: data.category,
      date: new Date(data.date),
      notes: data.notes,
      createdById: userId,
    },
  });
};

export const getRecords = async (filters: FilterRecordsInput) => {
  const where: Prisma.RecordWhereInput = {};

  if (filters.startDate || filters.endDate) {
    where.date = {};
    if (filters.startDate) where.date.gte = new Date(filters.startDate);
    if (filters.endDate) where.date.lte = new Date(filters.endDate);
  }

  if (filters.type) {
    where.type = filters.type;
  }

  if (filters.category) {
    where.category = filters.category;
  }

  return await prisma.record.findMany({
    where,
    orderBy: { date: "desc" },
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

export const getRecordById = async (id: string) => {
  const record = await prisma.record.findUnique({
    where: { id },
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  if (!record) {
    throw ApiError.notFound("Record not found");
  }

  return record;
};

export const updateRecord = async (id: string, data: UpdateRecordInput) => {
  const existingRecord = await prisma.record.findUnique({ where: { id } });
  if (!existingRecord) {
    throw ApiError.notFound("Record not found");
  }

  return await prisma.record.update({
    where: { id },
    data: {
      amount: data.amount,
      type: data.type,
      category: data.category,
      ...(data.date && { date: new Date(data.date) }),
      notes: data.notes,
    },
  });
};

export const deleteRecord = async (id: string) => {
  const existingRecord = await prisma.record.findUnique({ where: { id } });
  if (!existingRecord) {
    throw ApiError.notFound("Record not found");
  }

  await prisma.record.delete({ where: { id } });
  return { success: true, message: "Record deleted successfully" };
};
