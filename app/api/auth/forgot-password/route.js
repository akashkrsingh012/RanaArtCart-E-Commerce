import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import User from "@/models/User"
import { sendEmail } from "@/lib/email"
import crypto from "crypto"

export async function POST(request) {
    try {
        const { email } = await request.json()

        if (!email) {
            return NextResponse.json({ error: "Email is required." }, { status: 400 })
        }

        await connectToDatabase()

        const user = await User.findOne({ email: email.toLowerCase() })
        if (!user) {
            // For security, don't reveal if user exists
            return NextResponse.json({ message: "If an account exists with this email, you will receive a reset link." })
        }

        const resetToken = crypto.randomBytes(32).toString("hex")
        const resetTokenExpires = new Date(Date.now() + 3600000) // 1 hour

        user.resetToken = resetToken
        user.resetTokenExpires = resetTokenExpires
        await user.save()

        const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`

        await sendEmail({
            to: user.email,
            subject: "Password Reset Request - RanaArtCart",
            html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #c85a17; text-align: center;">Reset Your Password</h2>
          <p>You requested a password reset for your RanaArtCart account. Click the button below to set a new password:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" style="background-color: #c85a17; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
          </div>
          <p>If you didn't request this, you can safely ignore this email. The link will expire in 1 hour.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 12px; color: #888; text-align: center;">RanaArtCart - Handmade with Love</p>
        </div>
      `,
        })

        return NextResponse.json({ message: "Reset link sent to your email." })
    } catch (error) {
        console.error("Forgot password failed", error)
        return NextResponse.json({ error: "Something went wrong. Please try again later." }, { status: 500 })
    }
}
