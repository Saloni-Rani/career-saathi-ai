import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    const uri = process.env.MONGODB_URI;

    console.log('MongoDB URI diagnostic:', {
      exists: !!uri,
      startsCorrectly: uri?.startsWith('mongodb+srv://'),
      hasAtlasHost: uri?.includes(
        'careersaathicluster.elcthsj.mongodb.net'
      ),
      length: uri?.length,
    });

    const connection = await mongoose.connect(uri as string);

    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};

export default connectDB;