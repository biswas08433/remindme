import type { Prisma } from '@prisma/client';
import { prisma } from './db';

export type TaskCreateInput = Prisma.TaskCreateInput;
export type TaskUpdateInput = Prisma.TaskUpdateInput;

export const createTask = async (data: TaskCreateInput) => {
	return prisma.task.create({ data });
};

export const getTaskById = async (id: number) => {
	return prisma.task.findUnique({ where: { id } });
};

export const updateTask = async (id: number, data: TaskUpdateInput) => {
	return prisma.task.update({ where: { id }, data });
};

export const deleteTask = async (id: number) => {
	return prisma.task.delete({ where: { id } });
};

export const getAllTasksByUserId = async (userId: number) => {
	return prisma.task.findMany({ where: { userId } });
};
