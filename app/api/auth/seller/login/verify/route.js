import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import Seller from "@/models/Seller"
import { createAccessToken, createRefreshToken } from "@/lib/auth"

export async function POST(request) {
    try {
        const { email, otp } = await request.json()

        if (!email || !otp) {
            return NextResponse.json({ error: "Email and OTP are required." }, { status: 400 })
        }

        await connectToDatabase()

        const seller = await Seller.findOne({
            email: email.trim().toLowerCase(),
            otp: otp,
            otpExpires: { $gt: new Date() },
        })

        if (!seller) {
            return NextResponse.json({ error: "Invalid or expired verification code." }, { status: 401 })
        }

        // Clear OTP after successful verify
        seller.otp = undefined
        seller.otpExpires = undefined
        await seller.save()

        const accessToken = createAccessToken(seller)
        const refreshToken = createRefreshToken(seller)

        const cookieStore = await cookies()
        cookieStore.set("sellerRefreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // 7 days
        })
        cookieStore.set("sellerAccessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 15, // 15 minutes
        })

        return NextResponse.json({ accessToken })
    } catch (error) {
        console.error("Seller OTP verification failed", error)
        return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 500 })
    }
}
