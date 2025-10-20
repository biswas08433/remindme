import type { Handle } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';
import { findUserByIdDao } from '$lib/dao/user.dao';
import { env } from '$env/dynamic/private';

const JWT_SECRET = env.JWT_SECRET || 'your-secret-key';

export const handle: Handle = async ({ event, resolve }) => {
	const token = event.cookies.get('token');

	if (token) {
		try {
			const payload = jwt.verify(token, JWT_SECRET);

			// Runtime validation
			if (typeof payload !== 'object' || payload === null || !('userId' in payload)) {
				throw new Error('Invalid token payload');
			}

			if (typeof payload.userId !== 'number') {
				throw new Error('Invalid userId in token');
			}

			const validatedPayload = payload as { userId: number };
			const user = await findUserByIdDao(payload.userId);

			if (user) {
				event.locals.user = user;
			}
		} catch (error) {
			// Invalid token, clear the cookie
			console.error('JWT verification failed:', error);
			event.cookies.delete('token', { path: '/' });
		}
	}

	return resolve(event);
};
