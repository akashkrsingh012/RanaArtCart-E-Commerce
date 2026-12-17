"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/contexts/user-context"
import Link from "next/link"
import { useSeller } from "@/contexts/seller-context"
import { Loader2 } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const { login: loginUser } = useUser()
  const { loginSeller } = useSeller()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"login" | "otp">("login")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [isSeller, setIsSeller] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    setError("")
    setLoading(true)

    try {
      if (step === "login") {
        // Step 1: Validate credentials & send OTP (for both user & seller)
        const endpoint = isSeller ? "/api/auth/seller/login/otp" : "/api/auth/login/otp"
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        })

        const data = await res.json()
        if (!res.ok) throw new Error(data.error || "Failed to send OTP")

        setStep("otp")
      } else {
        // Step 2: Verify OTP
        const endpoint = isSeller ? "/api/auth/seller/login/verify" : "/api/auth/login/verify"
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, otp }),
        })

        const data = await res.json()
        if (!res.ok) throw new Error(data.error || "Invalid OTP")

        window.location.href = isSeller ? "/seller/dashboard" : "/"
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Action failed"
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card rounded-lg border border-border p-8">
        <h1 className="text-3xl font-bold text-foreground mb-2 text-center">
          {isSeller ? "Seller Login" : "Welcome Back"}
        </h1>
        <p className="text-muted-foreground text-center mb-6">
          {isSeller
            ? "Sign in to your seller dashboard"
            : "Sign in to your ranaartcart account"
          }
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">{error}</div>
          )}

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="isSeller"
              checked={isSeller}
              onChange={(e) => {
                setIsSeller(e.target.checked)
                setStep("login")
                setOtp("")
                setError("")
              }}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label htmlFor="isSeller" className="text-sm font-medium text-foreground cursor-pointer select-none">
              Login as a Seller
            </label>
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
            <input
              type="email"
              value={email}
              disabled={loading || step === "otp"}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-input text-foreground placeholder-muted-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
              placeholder={isSeller ? "seller@example.com" : "your@email.com"}
            />
          </div>

          {/* OTP Section - appears below email after step 1 for BOTH user & seller */}
          {step === "otp" && (
            <div className="bg-primary/5 p-3 rounded-lg border border-primary/20 space-y-2 animate-in slide-in-from-top-1 -mt-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Verification Code
                </label>
                <button
                  type="button"
                  onClick={() => { setStep("login"); setOtp("") }}
                  className="text-[10px] text-primary hover:underline font-medium"
                >
                  Change
                </button>
              </div>
              <input
                type="text"
                value={otp}
                maxLength={6}
                disabled={loading}
                autoFocus
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                className="w-full px-3 py-1.5 bg-input text-foreground placeholder-muted-foreground rounded border border-border focus:outline-none focus:ring-1 focus:ring-primary text-center text-xl font-bold tracking-[8px] disabled:opacity-50"
                placeholder="000000"
              />
              <p className="text-[10px] text-muted-foreground text-center">
                Enter code sent to <strong>{email}</strong>
              </p>
            </div>
          )}

          {/* Password Field */}
          {step === "login" && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-foreground">Password</label>
                {!isSeller && (
                  <Link href="/forgot-password" className="text-xs text-primary hover:underline">
                    Forgot Password?
                  </Link>
                )}
              </div>
              <input
                type="password"
                value={password}
                disabled={loading}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-input text-foreground placeholder-muted-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                placeholder="••••••••"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading || (step === "otp" && otp.length < 6)}
            className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <><Loader2 size={16} className="animate-spin" /> Please wait...</>
            ) : step === "login" ? "Get OTP" : "Verify & Sign In"}
          </button>
        </form>

        <div className="text-center text-muted-foreground mt-4">
          <p className="mb-2">Don't have an account?</p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/signup" className="text-primary font-semibold hover:underline">
              Sign up as a User
            </Link>
            <span>|</span>
            <Link href="/seller/register" className="text-primary font-semibold hover:underline">
              Sign up as a Seller
            </Link>
          </div>
        </div>

        <div className="text-center mt-6 pt-4 border-t border-border">
          <Link href="/admin/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-2">
            Login as Administrator
          </Link>
        </div>
      </div>
    </div>
  )
}
