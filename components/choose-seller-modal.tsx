"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"
import SellerCarousel from "@/components/SellerCarousel"

interface Product {
    id: string
    name: string
}

interface Seller {
    id: string
    businessName: string
    [key: string]: any
}

interface ChooseSellerModalProps {
    productId: string
    isOpen: boolean
    onClose: () => void
}

export default function ChooseSellerModal({ productId, isOpen, onClose }: ChooseSellerModalProps) {
    const router = useRouter()
    const [product, setProduct] = useState<Product | null>(null)
    const [sellers, setSellers] = useState<Seller[]>([])
    const [selectedSellerId, setSelectedSellerId] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!isOpen) return

        const fetchData = async () => {
            setLoading(true)
            try {
                // Fetch Product Details
                const productRes = await fetch(`/api/products/${productId}`)
                if (productRes.ok) {
                    const data = await productRes.json()
                    setProduct(data.product)
                }

                // Fetch Verified Sellers
                const sellersRes = await fetch("/api/sellers")
                if (sellersRes.ok) {
                    const data = await sellersRes.json()
                    setSellers(data.sellers)
                }
            } catch (error) {
                console.error("Failed to fetch data", error)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [productId, isOpen])

    const handleProceed = () => {
        if (!selectedSellerId) return
        router.push(`/checkout?productId=${productId}&sellerId=${selectedSellerId}`)
        onClose()
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent text-center">
                        Choose a Seller
                    </DialogTitle>
                    <DialogDescription className="text-lg text-center mt-2">
                        {loading ? (
                            "Loading artisans..."
                        ) : product ? (
                            <>
                                Select the best artisan to craft your <strong>{product.name}</strong>.
                                <br className="hidden sm:block" />
                                Review their ratings, stories, and verified status below.
                            </>
                        ) : (
                            "Select an artisan to support with your order."
                        )}
                    </DialogDescription>
                </DialogHeader>

                <div className="py-6">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12">
                            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                            <p className="text-muted-foreground">Finding the best artisans for you...</p>
                        </div>
                    ) : (
                        <SellerCarousel
                            sellers={sellers}
                            selectedId={selectedSellerId}
                            onSelect={setSelectedSellerId}
                        />
                    )}
                </div>

                <div className="flex justify-center mt-6">
                    <Button
                        onClick={handleProceed}
                        disabled={!selectedSellerId || loading}
                        size="lg"
                        className={`w-full sm:w-auto px-12 py-7 text-xl font-bold shadow-xl transition-all duration-300
                            ${selectedSellerId
                                ? "bg-primary hover:scale-105"
                                : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                            }
                        `}
                    >
                        Proceed to Checkout
                        <ArrowRight className="ml-2 h-6 w-6" />
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
