import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import EmailVerification from "@/models/EmailVerification"

export async function POST(request) {
    try {
        const { email, otp } = await request.json()

        if (!email || !otp) {
            return NextResponse.json({ error: "Email and OTP are required." }, { status: 400 })
        }

        await connectToDatabase()

        const verification = await EmailVerification.findOne({
            email: email.toLowerCase(),
            otp: otp,
            otpExpires: { $gt: new Date() },
        })

        if (!verification) {
            return NextResponse.json({ error: "Invalid or expired verification code." }, { status: 400 })
        }

        verification.isVerified = true
        await verification.save()

        return NextResponse.json({ message: "Email verified successfully." })
    } catch (error) {
        console.error("Failed to verify signup OTP", error)
        return NextResponse.json({ error: "Verification failed." }, { status: 500 })
    }
}
