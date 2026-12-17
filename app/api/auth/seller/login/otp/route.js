import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import Seller from "@/models/Seller"
import { verifyPassword } from "@/lib/auth"
import { sendEmail } from "@/lib/email"

export async function POST(request) {
    try {
        const { email, password } = await request.json()

        if (!email || !password) {
            return NextResponse.json({ error: "Email and password are required." }, { status: 400 })
        }

        await connectToDatabase()

        const seller = await Seller.findOne({ email: email.trim().toLowerCase() })
        if (!seller) {
            return NextResponse.json({ error: "Invalid credentials." }, { status: 401 })
        }

        if (!seller.isApproved) {
            return NextResponse.json({ error: "Account pending approval. Please wait for admin verification." }, { status: 403 })
        }

        const passwordValid = await verifyPassword(password, seller.password)
        if (!passwordValid) {
            return NextResponse.json({ error: "Invalid credentials." }, { status: 401 })
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const otpExpires = new Date(Date.now() + 600000) // 10 minutes

        seller.otp = otp
        seller.otpExpires = otpExpires
        await seller.save()

        // Log OTP for development/debugging
        console.log(`\n\n[SELLER LOGIN OTP] Email: ${email} | Code: ${otp}\n\n`)

        try {
            await sendEmail({
                to: seller.email,
                subject: "Seller Login Verification Code - RanaArtCart",
                html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
            <h2 style="color: #c85a17; text-align: center;">Seller Login Verification</h2>
            <p>Your login verification code for the RanaArtCart Seller Dashboard is:</p>
            <div style="text-align: center; margin: 30px 0;">
              <span style="font-size: 32px; font-weight: bold; color: #c85a17; letter-spacing: 5px; background-color: #fdf5f0; padding: 10px 20px; border-radius: 5px; border: 1px dashed #c85a17;">${otp}</span>
            </div>
            <p>This code will expire in 10 minutes. Do not share this code with anyone.</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
            <p style="font-size: 12px; color: #888; text-align: center;">RanaArtCart - Handmade with Love</p>
          </div>
        `,
            })
            return NextResponse.json({ message: "OTP sent to your email." })
        } catch (emailError) {
            console.error("Email send failed, OTP still generated:", emailError)
            return NextResponse.json({ message: "OTP generated. Check server terminal if email fails." })
        }
    } catch (error) {
        console.error("Seller OTP generation failed", error)
        return NextResponse.json({ error: "Failed to send verification code. Please try again." }, { status: 500 })
    }
}
