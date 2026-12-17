import mongoose from "mongoose"

const EmailVerificationSchema = new mongoose.Schema(
    {
        email: { type: String, required: true, unique: true, lowercase: true, index: true },
        otp: { type: String, required: true },
        otpExpires: { type: Date, required: true },
        isVerified: { type: Boolean, default: false },
    },
    { timestamps: true }
)

// Index to automatically delete expired verification records
EmailVerificationSchema.index({ otpExpires: 1 }, { expireAfterSeconds: 0 })

export default mongoose.models.EmailVerification || mongoose.model("EmailVerification", EmailVerificationSchema)
