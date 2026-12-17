import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-border">
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-lg font-bold mb-3">ranaartcart</h3>
            <p className="text-sm opacity-80">Supporting artisans and connecting handmade art to the world.</p>
            <div className="flex gap-3 mt-4">
              <Facebook size={18} className="hover:opacity-70 cursor-pointer transition-opacity" />
              <Twitter size={18} className="hover:opacity-70 cursor-pointer transition-opacity" />
              <Instagram size={18} className="hover:opacity-70 cursor-pointer transition-opacity" />
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li className="hover:opacity-100 cursor-pointer">About Us</li>
              <li className="hover:opacity-100 cursor-pointer">Careers</li>
              <li className="hover:opacity-100 cursor-pointer">Blog</li>
              <li className="hover:opacity-100 cursor-pointer">Press</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li className="hover:opacity-100 cursor-pointer">Contact Us</li>
              <li className="hover:opacity-100 cursor-pointer">Shipping Info</li>
              <li className="hover:opacity-100 cursor-pointer">Returns</li>
              <li className="hover:opacity-100 cursor-pointer">FAQ</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <div className="space-y-2 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+91 6204349055</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span className="break-all">hello@ranaartcart.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground border-opacity-20 pt-6 flex flex-col sm:flex-row items-center justify-between text-sm opacity-80 gap-3 text-center sm:text-left">
          <p>&copy; 2025 ranaartcart. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#" className="hover:opacity-100">Privacy Policy</a>
            <a href="#" className="hover:opacity-100">Terms of Service</a>
            <a href="#" className="hover:opacity-100">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
