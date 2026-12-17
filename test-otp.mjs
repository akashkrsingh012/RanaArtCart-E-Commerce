import fs from 'fs';
import mongoose from 'mongoose';

// Parse .env.local
const env = fs.readFileSync('.env.local', 'utf8');
env.split('\n').forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
        let val = match[2].trim();
        if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
        process.env[match[1].trim()] = val;
    }
});

// Mock models to avoid Next.js specific imports if any
const EmailVerificationSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    otp: { type: String, required: true },
    otpExpires: { type: Date, required: true },
    isVerified: { type: Boolean, default: false },
}, { timestamps: true });
EmailVerificationSchema.index({ otpExpires: 1 }, { expireAfterSeconds: 0 });
const EmailVerification = mongoose.models.EmailVerification || mongoose.model("EmailVerification", EmailVerificationSchema);

async function test() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, { dbName: process.env.MONGODB_DB });
        console.log("Connected to DB.");

        const email = "akashkrsingh012@gmail.com";
        const otp = "123456";
        const otpExpires = new Date(Date.now() + 600000);

        console.log("Attempting findOneAndUpdate...");
        await EmailVerification.findOneAndUpdate(
            { email: email.toLowerCase() },
            {
                otp,
                otpExpires,
                isVerified: false
            },
            { upsert: true, new: true }
        );
        console.log("findOneAndUpdate succeeded.");

    } catch (error) {
        console.error("Error occurred:", error);
    } finally {
        await mongoose.disconnect();
    }
}

test();
