import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import User from "@/models/User"
import { hashPassword } from "@/lib/auth"

export async function POST(request) {
    try {
        const { token, password } = await request.json()

        if (!token || !password) {
            return NextResponse.json({ error: "Token and password are required." }, { status: 400 })
        }

        if (password.length < 6) {
            return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 })
        }

        await connectToDatabase()

        const user = await User.findOne({
            resetToken: token,
            resetTokenExpires: { $gt: new Date() },
        })

        if (!user) {
            return NextResponse.json({ error: "Invalid or expired reset token." }, { status: 400 })
        }

        user.password = await hashPassword(password)
        user.resetToken = undefined
        user.resetTokenExpires = undefined
        await user.save()

        return NextResponse.json({ message: "Password reset successful. You can now login." })
    } catch (error) {
        console.error("Reset password failed", error)
        return NextResponse.json({ error: "Something went wrong. Please try again later." }, { status: 500 })
    }
}
