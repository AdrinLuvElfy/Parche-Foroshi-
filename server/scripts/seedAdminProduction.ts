import { User } from '../database';
import bcrypt from 'bcryptjs';

async function main() {
  try {
    const username = process.env.ADMIN_USERNAME || 'admin4321';
    const plainPassword = process.env.ADMIN_PASSWORD || 'llll';

    const existing = User.findOne({ username });
    if (existing) {
      console.log('Admin user already exists:', username);
      return;
    }

    const passwordHash = await bcrypt.hash(plainPassword, 10);
    User.create({ username, passwordHash, role: 'ADMIN' });
    console.log('Admin user created:', username);
  } catch (err) {
    console.error('Error creating admin:', err);
  }
}

main();
