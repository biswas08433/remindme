import { PrismaClient } from '@prisma/client';
import { log } from 'console';

declare global {
	var prisma: PrismaClient | undefined;
}

// Prevent multiple instances of Prisma Client in development
export const prisma = global.prisma || new PrismaClient();

if (process.env['NODE_ENV'] === 'development') {
	global.prisma = prisma;
}

export const connectDB = async () => {
	try {
		await prisma.$connect();
		log('Prisma connected to MongoDB');
	} catch (err) {
		log('Failed to connect to database:', err);
		log('Database will not be available for this session');
		process.exit(1);
	}
};

export const disconnectDB = async () => {
	try {
		await prisma.$disconnect();
		log('Prisma disconnected from MongoDB');
	} catch (err) {
		log('Error disconnecting from database:', err);
	}
};
