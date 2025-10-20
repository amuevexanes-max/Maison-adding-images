"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [shippingAddress, setShippingAddress] = useState<string>(""); // ✅ Added
  const [showAddressModal, setShowAddressModal] = useState(false); // ✅ Popup control

  // Load cart + address
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const storedAddress = localStorage.getItem("shippingAddress") || "";
    setCartItems(storedCart);
    setShippingAddress(storedAddress);
  }, []);

  // ✅ Remove selected items
  const removeSelectedItems = () => {
    const updatedCart = cartItems.filter(
      (item) => !selectedItems.includes(item.id)
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setSelectedItems([]);
  };

  // ✅ Save new address
  const handleSaveAddress = (newAddress: string) => {
    setShippingAddress(newAddress);
    localStorage.setItem("shippingAddress", newAddress);
    setShowAddressModal(false);
  };

  if (cartItems.length === 0) {
    return (
      <main className="p-8 text-center text-gray-500">
        Your cart is empty.
      </main>
    );
  }

  return (
    <main className="p-8 grid grid-cols-1 md:grid-cols-3 gap-10">
      {/* LEFT SIDE: Cart Items */}
      <section className="md:col-span-2 space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Your Cart</h1>

          {selectedItems.length > 0 && (
            <button
              onClick={removeSelectedItems}
              className="bg-white text-black border border-black text-sm px-2 py-1 rounded-md hover:bg-gray-100 transition"
            >
              Remove Selected
            </button>
          )}
        </div>

        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center gap-6 border-b pb-4">
            <input
              type="checkbox"
              checked={selectedItems.includes(item.id)}
              onChange={() => {
                if (selectedItems.includes(item.id)) {
                  setSelectedItems(selectedItems.filter((id) => id !== item.id));
                } else {
                  setSelectedItems([...selectedItems, item.id]);
                }
              }}
              className="h-5 w-5 accent-black cursor-pointer"
            />

            <div className="relative w-24 h-24">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="text-gray-500">${item.price.toFixed(2)}</p>
              <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
            </div>
          </div>
        ))}
      </section>

      {/* RIGHT SIDE: Order Summary */}
      <aside className="bg-gray-100 p-6 rounded-lg shadow-md h-fit flex flex-col justify-between">
        <div>
          {/* ✅ Shipping Address */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm text-gray-500">Shipping Address:</h3>
              <p className="text-base font-medium text-gray-800 mt-1">
                {shippingAddress || "No address provided"}
              </p>
            </div>
            <button
              onClick={() => setShowAddressModal(true)}
              className="text-sm text-black border border-black px-3 py-1 rounded-md hover:bg-gray-100 transition"
            >
              Change
            </button>
          </div>

          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          {/* Subtotal */}
          <div className="flex justify-between items-center pt-4 text-lg font-medium">
            <span className="text-gray-600">Subtotal</span>
            <span className="text-black">
              $
              {cartItems
                .reduce((sum, item) => sum + item.price * item.quantity, 0)
                .toFixed(2)}
            </span>
          </div>

          {/* Shipping Fee */}
          <div className="flex justify-between text-lg font-medium mt-2">
            <span>Shipping Fee</span>
            <span>$0.00</span>
          </div>

          {/* Total */}
          <div className="flex justify-between text-lg font-bold mt-4">
            <span>Total</span>
            <span>
              $
              {cartItems
                .reduce((sum, item) => sum + item.price * item.quantity, 0)
                .toFixed(2)}
            </span>
          </div>
        </div>

        {/* Checkout Button */}
        <button
          onClick={() => alert("Checkout flow coming soon!")}
          className="mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Proceed to Checkout
        </button>
      </aside>

      {/* ✅ Popup Modal for Changing Address */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Change Shipping Address</h3>
            <textarea
              defaultValue={shippingAddress}
              placeholder="Enter your new shipping address..."
              className="w-full border border-gray-300 rounded-md p-2 mb-4 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-black"
              id="addressInput"
            ></textarea>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowAddressModal(false)}
                className="px-4 py-2 text-sm border border-gray-400 rounded-md hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={() =>
                  handleSaveAddress(
                    (document.getElementById("addressInput") as HTMLTextAreaElement)
                      ?.value || ""
                  )
                }
                className="px-4 py-2 text-sm bg-black text-white rounded-md hover:bg-gray-800"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
