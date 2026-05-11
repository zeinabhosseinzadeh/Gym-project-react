import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } =
    useContext(CartContext);

  const itemCount = cartItems.reduce((sum, i) => sum + (i.quantity || 0), 0);

  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <main className="p-15 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6 mt-5">
        <h2 className="text-3xl font-bold">🛒 Your Cart...</h2>

        <div className="relative">
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 bg-white shadow rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 7h14l-2-7M10 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z"
              />
            </svg>
            <span className="text-sm font-medium">Cart</span>
          </button>

          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
              {itemCount}
            </span>
          )}
        </div>
      </div>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">No items in your cart.</p>
      ) : (
        <>
          <ul className="space-y-4">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center bg-white shadow rounded-xl p-4"
              >
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-500">${item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>
                  <span className="font-bold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-4 text-red-500 font-semibold"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-between items-center font-bold text-xl">
            <span>Total:</span>
            <span>${total}</span>
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={clearCart}
              className="px-6 py-3 bg-gray-300 rounded-lg hover:bg-gray-400"
            >
              Clear Cart
            </button>
            <button className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600">
              Checkout
            </button>
          </div>
        </>
      )}
    </main>
  );
}