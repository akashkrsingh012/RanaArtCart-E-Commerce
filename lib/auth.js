import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const getJwtSecrets = () => {
  const JWT_SECRET = process.env.JWT_SECRET
  const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET

  if (!JWT_SECRET || !JWT_REFRESH_SECRET) {
    throw new Error("JWT secrets are not configured")
  }

  return { JWT_SECRET, JWT_REFRESH_SECRET }
}

export const createAccessToken = (user) => {
  const { JWT_SECRET } = getJwtSecrets()
  return jwt.sign(
    {
      sub: user._id?.toString(),
      email: user.email,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: "1d" }
  )
}

export const createRefreshToken = (user) => {
  const { JWT_REFRESH_SECRET } = getJwtSecrets()
  return jwt.sign(
    {
      sub: user._id?.toString(),
      email: user.email,
    },
    JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  )
}

export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}

export const verifyPassword = (password, hash) => bcrypt.compare(password, hash)
















