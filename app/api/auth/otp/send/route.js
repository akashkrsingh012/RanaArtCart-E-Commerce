import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import EmailVerification from "@/models/EmailVerification"
import User from "@/models/User"
import Seller from "@/models/Seller"
import { sendEmail } from "@/lib/email"

export async function POST(request) {
    try {
        const { email } = await request.json()

        if (!email) {
            return NextResponse.json({ error: "Email is required." }, { status: 400 })
        }

        await connectToDatabase()

        // Check if user or seller already exists
        const [existingUser, existingSeller] = await Promise.all([
            User.findOne({ email: email.toLowerCase() }),
            Seller.findOne({ email: email.toLowerCase() }),
        ])

        if (existingUser || existingSeller) {
            return NextResponse.json({ error: "Email already in use." }, { status: 409 })
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const otpExpires = new Date(Date.now() + 600000) // 10 minutes

        // Upsert verification record
        await EmailVerification.findOneAndUpdate(
            { email: email.toLowerCase() },
            {
                otp,
                otpExpires,
                isVerified: false
            },
            { upsert: true, new: true }
        )

        // Log OTP for development/debugging purposes
        console.log(`\n\n[SIGNUP OTP] Email: ${email} | Code: ${otp}\n\n`)

        try {
            await sendEmail({
                to: email,
                subject: "Your Signup Verification Code - RanaArtCart",
                html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
              <h2 style="color: #c85a17; text-align: center;">Verify Your Email</h2>
              <p>Thank you for choosing RanaArtCart. Your verification code for signing up is:</p>
              <div style="text-align: center; margin: 30px 0;">
                <span style="font-size: 32px; font-weight: bold; color: #c85a17; letter-spacing: 5px; background-color: #fdf5f0; padding: 10px 20px; border-radius: 5px; border: 1px dashed #c85a17;">${otp}</span>
              </div>
              <p>This code will expire in 10 minutes. Enter this code to complete your registration.</p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="font-size: 12px; color: #888; text-align: center;">RanaArtCart - Handmade with Love</p>
            </div>
          `,
            })
            return NextResponse.json({ message: "OTP sent successfully." })
        } catch (emailError) {
            console.error("Email send failed, but OTP generated:", emailError)
            return NextResponse.json({
                message: "OTP generated (Check server console). Email delivery failed.",
                warning: "Email sending failed. If you are in development, check the terminal for the OTP."
            })
        }
    } catch (error) {
        console.error("Failed to send signup OTP", error)
        return NextResponse.json({ error: "Failed to send verification code." }, { status: 500 })
    }
}
