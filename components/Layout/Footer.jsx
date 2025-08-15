import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-black text-white pt-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-40 border-b border-white- pb-10">
        {/* Subscribe */}
        <div>
          <h3 className="font-bold text-base mb-2">BE THE FIRST TO KNOW</h3>
          <p className="text-sm mb-4">Sign up for updates from mettā muse.</p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row sm:items-stretch sm:space-x-2 space-y-2 sm:space-y-0"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your e-mail..."
              className="w-full px-3 py-2 rounded bg-white text-black text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 border border-gray-600/75 text-sm text-gray-600/75 dark:text-sky-400/2 bg-transparent rounded hover:bg-white hover:text-black transition"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>

        <div>
          <h3 className="font-bold text-base mb-2">CONTACT US</h3>
          <p className="text-sm mb-1">+44 221 133 5360</p>
          <p className="text-sm mb-4">customercare@mettamuse.com</p>

          <h3 className="font-bold text-base mb-2">CURRENCY</h3>
          <div className="flex items-center gap-2 mb-2">
            <Image
              src="/images/United States of America (US).svg"
              alt="USD"
              width={20}
              height={14}
            />
            <span className="text-sm">USD</span>
          </div>
          <p className="text-xs text-white font-light">
            Transactions will be completed in Euros and a currency reference is available on hover.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-sm">
        <div>
          <h4 className="font-bold mb-3">mettā muse</h4>
          <ul className="space-y-1">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/stories">Stories</Link></li>
            <li><Link href="/artisans">Artisans</Link></li>
            <li><Link href="/boutiques">Boutiques</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-3">QUICK LINKS</h4>
          <ul className="space-y-1">
            <li><Link href="/orders">Orders & Shipping</Link></li>
            <li><Link href="/seller">Join/Login as a Seller</Link></li>
            <li><Link href="/pricing">Payment & Pricing</Link></li>
            <li><Link href="/returns">Return & Refunds</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-3">FOLLOW US</h4>
          <div className="flex gap-4 items-center">
            <Link href="https://instagram.com" aria-label="Instagram">
              <Image src="/images/insta.svg" alt="Instagram" width={24} height={24} />
            </Link>
            <Link href="https://linkedin.com" aria-label="LinkedIn">
              <Image src="/images/linkedin.svg" alt="LinkedIn" width={24} height={24} />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-3">mettā muse ACCEPTS</h4>
          <div className="flex flex-wrap gap-3 items-center">
            <Image src="/images/gpay.png" alt="Google Pay" width={40} height={24} />
            <Image src="/images/merchant.svg" alt="Visa" width={40} height={24} />
            <Image src="/images/amex.svg" alt="Amex" width={40} height={24} />
            <Image src="/images/apple-pay.svg" alt="Apple Pay" width={40} height={24} />
            <Image src="/images/paypal.svg" alt="PayPal" width={40} height={24} />
            <Image src="/images/payment.svg" alt="payment" width={40} height={24} />
          </div>
        </div>
      </div>
    </footer>
  );
}
