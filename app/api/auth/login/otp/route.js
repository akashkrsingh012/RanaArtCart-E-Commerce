import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import User from "@/models/User"
import { verifyPassword } from "@/lib/auth"
import { sendEmail } from "@/lib/email"

export async function POST(request) {
    try {
        const { email, password } = await request.json()

        if (!email || !password) {
            return NextResponse.json({ error: "Email and password are required." }, { status: 400 })
        }

        await connectToDatabase()

        const user = await User.findOne({ email: email.toLowerCase() })
        if (!user) {
            return NextResponse.json({ error: "Invalid credentials." }, { status: 401 })
        }

        const passwordValid = await verifyPassword(password, user.password)
        if (!passwordValid) {
            return NextResponse.json({ error: "Invalid credentials." }, { status: 401 })
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const otpExpires = new Date(Date.now() + 600000) // 10 minutes

        user.otp = otp
        user.otpExpires = otpExpires
        await user.save()

        await sendEmail({
            to: user.email,
            subject: "Login Verification Code - RanaArtCart",
            html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #c85a17; text-align: center;">Login Verification</h2>
          <p>Your verification code for logging into RanaArtCart is:</p>
          <div style="text-align: center; margin: 30px 0;">
            <span style="font-size: 32px; font-weight: bold; color: #c85a17; letter-spacing: 5px; background-color: #fdf5f0; padding: 10px 20px; border-radius: 5px; border: 1px dashed #c85a17;">${otp}</span>
          </div>
          <p>This code will expire in 10 minutes. Please do not share this code with anyone.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 12px; color: #888; text-align: center;">RanaArtCart - Handmade with Love</p>
        </div>
      `,
        })

        return NextResponse.json({ message: "OTP sent to your email." })
    } catch (error) {
        console.error("OTP generation failed", error)
        return NextResponse.json({ error: "Failed to send verification code. Please try again." }, { status: 500 })
    }
}
