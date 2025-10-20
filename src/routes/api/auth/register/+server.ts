import { json } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';
import { createUserDao, findUserByUsernameDao } from '$lib/dao/user.dao';
import { env } from '$env/dynamic/private';

const JWT_SECRET = env.JWT_SECRET || 'your-secret-key';

export async function POST({ request }) {
	try {
		const { username, password } = await request.json();

		if (!username || !password) {
			return json({ error: 'Username and password are required' }, { status: 400 });
		}

		const existingUser = await findUserByUsernameDao(username);
		if (existingUser) {
			return json({ error: 'Username already exists' }, { status: 409 });
		}

		const newUser = await createUserDao({
			username,
			password: await Bun.password.hash(password)
		});

		if (!newUser) {
			return json({ error: 'Failed to create user' }, { status: 500 });
		}

		const token = jwt.sign(
			{
				userId: newUser.id
			},
			JWT_SECRET,
			{ expiresIn: '24h' }
		);

		return json({
			token
		});
	} catch (error) {
		console.error('Register error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
}
