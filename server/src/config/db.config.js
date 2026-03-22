import mongoose from 'mongoose';
import dns from 'node:dns';

const applyCustomDnsServers = () => {
  const customDns = process.env.DNS_SERVERS;
  if (!customDns) return;

  const servers = customDns
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);

  if (servers.length === 0) return;

  dns.setServers(servers);
  console.log(`Using custom DNS servers: ${servers.join(', ')}`);
};

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined in your .env file');
    }

    applyCustomDnsServers();

    // Mongoose 9.x handles connection options automatically
    const conn = await mongoose.connect(mongoURI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
