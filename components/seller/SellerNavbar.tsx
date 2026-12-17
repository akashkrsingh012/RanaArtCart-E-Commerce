"use client"

import { Bell, Search, User } from "lucide-react"
import { useSeller } from "@/contexts/seller-context"

export default function SellerNavbar() {
  const { currentSeller } = useSeller()

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products, orders..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
              {currentSeller?.name?.charAt(0).toUpperCase() || "S"}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{currentSeller?.name || "Seller"}</p>
              <p className="text-xs text-gray-500">{currentSeller?.email || ""}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
















