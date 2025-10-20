import { json } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';
import { findUserByUsernameDao } from '$lib/dao/user.dao';
import { env } from '$env/dynamic/private';

const JWT_SECRET = env.JWT_SECRET || 'your-secret-key';

export async function POST({ request }) {
	try {
		const { username, password } = await request.json();

		if (!username || !password) {
			return json({ error: 'Username and password are required' }, { status: 400 });
		}

		const user = await findUserByUsernameDao(username);

		if (!user || !(await Bun.password.verify(password, user.password))) {
			return json({ error: 'Invalid credentials' }, { status: 401 });
		}

		// Generate JWT token
		const token = jwt.sign(
			{
				userId: user.id
			},
			JWT_SECRET,
			{ expiresIn: '24h' }
		);

		return json({
			token
		});
	} catch (error) {
		console.error('Login error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
}
