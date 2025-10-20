import { createUserDao } from '../lib/dao/user.dao.js';

async function createTestUser() {
	try {
		const user = await createUserDao({
			username: 'testuser',
			password: 'testpass'
		});
		console.log('Test user created:', user);
	} catch (error) {
		console.error('Error creating user:', error);
	} finally {
		process.exit(0);
	}
}

createTestUser();
