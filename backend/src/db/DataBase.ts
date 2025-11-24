import mongoose from "mongoose";

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URL ?? "", {}).then((data): void => {
    console.log(`mongo db connected to prod ${data.connection.host}`);
  });
};

export default connectDB;
