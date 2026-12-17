"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/contexts/user-context"
import Link from "next/link"
import { CheckCircle2, Loader2, Send } from "lucide-react"

export default function SignupPage() {
  const router = useRouter()
  const { signup } = useUser()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  })
  const [otp, setOtp] = useState("")
  const [isVerified, setIsVerified] = useState(false)
  const [showOtpField, setShowOtpField] = useState(false)
  const [sendingOtp, setSendingOtp] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)
  const [error, setError] = useState("")

  const sendOtp = async () => {
    if (!formData.email) {
      setError("Please enter your email first")
      return
    }
    setError("")
    setSendingOtp(true)
    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to send OTP")
      setShowOtpField(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send OTP")
    } finally {
      setSendingOtp(false)
    }
  }

  const verifyOtp = async () => {
    if (!otp) {
      setError("Please enter the OTP")
      return
    }
    setError("")
    setVerifyingOtp(true)
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, otp }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Invalid OTP")
      setIsVerified(true)
      setShowOtpField(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed")
    } finally {
      setVerifyingOtp(false)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.name || !formData.email || !formData.password || !formData.phone) {
      setError("Please fill in all fields")
      return
    }

    if (!isVerified) {
      setError("Please verify your email first")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    try {
      await signup(formData.name, formData.email, formData.password, formData.phone)
      router.push("/")
    } catch (err) {
      const message = err instanceof Error ? err.message : "Signup failed"
      setError(message)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card rounded-lg border border-border p-8">
        <h1 className="text-3xl font-bold text-foreground mb-2 text-center">Create Account</h1>
        <p className="text-muted-foreground text-center mb-6">Join ranaartcart today</p>

        <form onSubmit={handleSignup} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">{error}</div>
          )}

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 bg-input text-foreground placeholder-muted-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
            <div className="flex gap-2">
              <input
                type="email"
                value={formData.email}
                disabled={isVerified}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="flex-1 px-4 py-2 bg-input text-foreground placeholder-muted-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                placeholder="your@email.com"
              />
              {!isVerified && (
                <button
                  type="button"
                  onClick={sendOtp}
                  disabled={sendingOtp || !formData.email}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50 flex items-center gap-2 whitespace-nowrap"
                >
                  {sendingOtp ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {showOtpField ? "Resend" : "Verify"}
                </button>
              )}
              {isVerified && (
                <div className="flex items-center text-green-600 font-medium text-sm px-2">
                  <CheckCircle2 size={20} className="mr-1" />
                  Verified
                </div>
              )}
            </div>
          </div>

          {showOtpField && !isVerified && (
            <div className="bg-primary/5 p-3 rounded-lg border border-primary/20 space-y-2 animate-in slide-in-from-top-1 -mt-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Verification Code</label>
                <span className="text-[10px] text-muted-foreground">Check your email</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={otp}
                  maxLength={6}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="flex-1 px-3 py-1.5 bg-input text-foreground placeholder-muted-foreground rounded border border-border focus:outline-none focus:ring-1 focus:ring-primary text-center text-base tracking-[4px]"
                  placeholder="000000"
                />
                <button
                  type="button"
                  onClick={verifyOtp}
                  disabled={verifyingOtp || otp.length < 6}
                  className="px-4 py-1.5 bg-primary text-primary-foreground rounded text-xs font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {verifyingOtp ? <Loader2 size={14} className="animate-spin" /> : "Verify Code"}
                </button>
              </div>
              {/* Developer hint if SMTP fails */}
              {error.includes("terminal") && (
                <p className="text-[10px] text-orange-600 font-medium italic">
                  Note: If email fails, check terminal for OTP.
                </p>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 bg-input text-foreground placeholder-muted-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="+91 9876543210"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-2 bg-input text-foreground placeholder-muted-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Confirm Password</label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="w-full px-4 py-2 bg-input text-foreground placeholder-muted-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={!isVerified}
            className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-muted-foreground mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
