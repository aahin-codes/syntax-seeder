import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  // Fail fast with a clear error when env var is missing
  throw new Error("Missing MONGODB_URI environment variable");
}

let cached = (global as any).mongoose;


// const connectMongo = async () => {

//   if(mongoose.connections.length > 0){
//     if(mongoose.connections[0].readyState === 1){
//       return;
//     }
//     await mongoose.disconnect();
//   }

//   await mongoose.connect(MONGODB_URI)
  
// };
if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectMongo() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectMongo;