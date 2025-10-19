import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User';

dotenv.config();

async function main() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error('MONGODB_URI is not set');
    process.exit(1);
  }

  await mongoose.connect(mongoUri);
  try {
    const username = process.env.ADMIN_USERNAME || 'admin4321';
    const plainPassword = process.env.ADMIN_PASSWORD || 'llll';

    const existing = await User.findOne({ username });
    if (existing) {
      console.log('Admin user already exists:', username);
      return;
    }

    const passwordHash = await bcrypt.hash(plainPassword, 10);
    await User.create({ username, passwordHash, role: 'ADMIN' });
    console.log('Admin user created:', username);
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


