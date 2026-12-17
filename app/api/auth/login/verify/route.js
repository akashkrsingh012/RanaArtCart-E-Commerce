import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import User from "@/models/User"
import { createAccessToken, createRefreshToken } from "@/lib/auth"

export async function POST(request) {
    try {
        const { email, otp } = await request.json()

        if (!email || !otp) {
            return NextResponse.json({ error: "Email and OTP are required." }, { status: 400 })
        }

        await connectToDatabase()

        const user = await User.findOne({
            email: email.toLowerCase(),
            otp: otp,
            otpExpires: { $gt: new Date() },
        })

        if (!user) {
            return NextResponse.json({ error: "Invalid or expired verification code." }, { status: 401 })
        }

        // Clear OTP after successful verify
        user.otp = undefined
        user.otpExpires = undefined
        await user.save()

        const accessToken = createAccessToken(user)
        const refreshToken = createRefreshToken(user)

        const cookieStore = await cookies()
        cookieStore.set("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // 7 days
        })

        cookieStore.set("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24, // 1 day
        })

        return NextResponse.json({ accessToken })
    } catch (error) {
        console.error("OTP verification failed", error)
        return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 500 })
    }
}
