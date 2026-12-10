// import mongoose from "mongoose";

// // Use alternative DNS servers
// const MONGODB_URI = process.env.MONGODB_URI!;

// if (!MONGODB_URI) {
//   throw new Error(
//     "Please define the MONGODB_URI environment variable inside .env.local"
//   );
// }


// const cached = globalThis as typeof globalThis & {
//   mongoose?: {
//     conn: typeof mongoose | null;
//     promise: Promise<typeof mongoose> | null;
//   };
// };

// if (!cached.mongoose) {
//   cached.mongoose = {
//     conn: null,
//     promise: null,
//   };
// }

// async function connectDB() {
//   if (cached.mongoose!.conn) {
//     return cached.mongoose!.conn;
//   }

//   if (!cached.mongoose!.promise) {
//     cached.mongoose!.promise = mongoose.connect(MONGODB_URI);
//   }

//   cached.mongoose!.conn = await cached.mongoose!.promise;

//   return cached.mongoose!.conn;
// }

// export default connectDB;

<<<<<<< Updated upstream









=======
>>>>>>> Stashed changes
import mongoose from "mongoose";

const cached = globalThis as typeof globalThis & {
  mongoose?: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
};

if (!cached.mongoose) {
  cached.mongoose = {
    conn: null,
    promise: null,
  };
}

async function connectDB() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not defined");
  }

  if (cached.mongoose!.conn) {
    return cached.mongoose!.conn;
  }

  if (!cached.mongoose!.promise) {
    cached.mongoose!.promise = mongoose.connect(MONGODB_URI);
  }

  try {
    cached.mongoose!.conn = await cached.mongoose!.promise;
  } catch (error) {
    cached.mongoose!.promise = null;
    throw error;
  }

  return cached.mongoose!.conn;
}

export default connectDB;

