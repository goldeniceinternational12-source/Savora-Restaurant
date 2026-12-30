
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatCurrency";

export default function CartDrawer({ open, onClose }) {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
    clearCart,
  } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        aria-label="Close cart"
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-orange-100 p-3 text-orange-600">
              <ShoppingBag size={22} />
            </span>
            <div>
              <h2 className="text-xl font-black text-stone-900">
                Your Cart
              </h2>
              <p className="text-sm text-stone-500">
                {cartItems.length} different item(s)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-full p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
          >
            <X size={23} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="rounded-full bg-orange-50 p-6 text-orange-600">
              <ShoppingBag size={38} />
            </div>
            <h3 className="mt-5 text-xl font-black text-stone-900">
              Your cart is empty
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              You haven't added any meals yet. Explore our menu and find
              something delicious.
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-orange-600 px-6 py-3 font-bold text-white hover:bg-orange-700"
            >
              Explore menu
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-stone-100 pb-5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 rounded-2xl object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-stone-900">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-orange-600">
                          {formatCurrency(item.price)}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-3 rounded-full border border-stone-200 px-2 py-1">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="rounded-full p-1 hover:bg-stone-100"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="min-w-4 text-center text-sm font-bold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="rounded-full p-1 hover:bg-stone-100"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <span className="font-black text-stone-900">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-200 bg-[#fffaf5] p-5">
              <div className="mb-3 flex justify-between text-sm text-stone-600">
                <span>Subtotal</span>
                <span className="font-bold text-stone-900">
                  {formatCurrency(cartTotal)}
                </span>
              </div>

              <div className="mb-5 flex justify-between text-lg font-black text-stone-900">
                <span>Total</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>

              <button
                onClick={() =>
                  window.alert(
                    "This is a frontend demo. Online ordering and payment will be enabled after connecting an order and payment backend."
                  )
                }
                className="w-full rounded-full bg-orange-600 px-6 py-4 font-bold text-white transition hover:bg-orange-700"
              >
                Continue to checkout
              </button>

              <button
                onClick={clearCart}
                className="mt-3 w-full text-sm font-semibold text-stone-500 hover:text-red-600"
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
