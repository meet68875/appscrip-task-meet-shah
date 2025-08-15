import { useState } from "react";
import Image from "next/image";
import ProductTag from "./ProductTag";

export default function ProductCard({ product }) {
  // Fake flags for demo
  const tag = product.id % 5 === 1 ? "new" : product.id % 7 === 0 ? "oos" : null;

  // State to track wishlist toggle
  const [wished, setWished] = useState(false);

  const toggleWishlist = () => setWished((prev) => !prev);

  return (
    <article className="relative bg-white flex flex-col">
      {/* Tag */}
      {tag && (
        <div className="absolute top-3 left-3 z-10">
          <ProductTag type={tag} />
        </div>
      )}

      {/* Product Image */}
      <div className="relative w-full aspect-square bg-gray-50 rounded-t-lg overflow-hidden border-b border-gray-200">
        <Image
          src={product.image}
          alt={`${product.title} product image`}
          fill
          className="object-contain p-6"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      {/* Info */}
      <div className="px-4 py-3 flex flex-col flex-1">
        <h3
          className="text-base font-semibold text-gray-900 truncate"
          title={product.title}
        >
          {product.title}
        </h3>

        {/* Bottom row with pricing text on left and heart on right */}
        <div className="mt-auto flex items-center justify-between text-xs text-gray-500">
          <p className="truncate whitespace-nowrap">
            Sign in or create an account to see pricing
          </p>

          <button
            aria-label="Add to wishlist"
            className="flex items-center justify-center w-9 h-9"
            onClick={toggleWishlist}
          >
            <Image
              src="/images/heart.svg"
              alt="Add to wishlist"
              width={18}
              height={18}
              style={{ filter: wished ? "invert(33%) sepia(84%) saturate(4269%) hue-rotate(345deg) brightness(99%) contrast(102%)" : "none" }}
            />
          </button>
        </div>
      </div>
    </article>
  );
}
