import mongoose from "mongoose";

const connectDataBase = async () => {
  const url = process.env.MONGODB_URL;
  mongoose.connect(url).then((data) => {
    console.log(`mongoDb connect with Database ${data.connection.host}`);
  });
};

export default connectDataBase;
