import mongoose from "mongoose"

let cached = globalThis._mongoose

if (!cached) {
  cached = globalThis._mongoose = { conn: null, promise: null }
}

export function getDatabaseError(error) {
  const message = error instanceof Error ? error.message : String(error)

  if (
    message.includes("MONGODB_URI") ||
    message.includes("MONGODB_DB") ||
    message.includes("JWT secrets")
  ) {
    return {
      status: 503,
      message: "Server configuration is incomplete. Please try again after the database settings are configured.",
    }
  }

  if (
    message.includes("Could not connect") ||
    message.includes("whitelist") ||
    message.includes("ECONNREFUSED") ||
    message.includes("ServerSelectionError") ||
    message.includes("MongoServerSelectionError") ||
    message.includes("authentication failed") ||
    message.includes("bad auth")
  ) {
    return {
      status: 503,
      message: "Database connection failed. Please check MongoDB Atlas network access and credentials.",
    }
  }

  return { status: 500, message: "A database error occurred. Please try again." }
}

export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI
  const dbName = process.env.MONGODB_DB

  if (!uri) {
    throw new Error("Please define MONGODB_URI")
  }

  if (!dbName) {
    throw new Error("Please define MONGODB_DB")
  }

  if (cached.conn) return cached.conn

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, { dbName })
      .then((mongooseInstance) => mongooseInstance)
      .catch((err) => {
        cached.promise = null
        throw err
      })
  }

  cached.conn = await cached.promise
  return cached.conn
}

