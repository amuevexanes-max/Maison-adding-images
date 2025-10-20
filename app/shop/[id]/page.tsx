"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { useRouter } from "next/navigation";


const products = [
  { id: 1, image: "/album1.jpg", title: "Sonder (Deluxe Edition)", price: "$12.99", description: "A deep, cinematic album blending emotion and electronic soundscapes." },
  { id: 2, image: "/album2.jpg", title: "Amue", price: "$10.99", description: "An immersive listening journey exploring rhythm, harmony, and identity." },
  { id: 3, image: "/album3.jpg", title: "Beautiful Chaos", price: "$9.99", description: "A balance between melody and madness — for lovers of sonic storytelling." },
  // Add other products too...
];

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const resolvedParams = React.use(params) as { id: string };
  const product = products.find((p) => p.id === Number(resolvedParams.id));

  const [quantity, setQuantity] = useState(1);
  const totalPrice = (parseFloat(product.price.replace('$', '')) * quantity).toFixed(2);
  const [activeTab, setActiveTab] = useState("Details");
  const [showCartPopup, setShowCartPopup] = useState(false);
  const [showMembershipOptions, setShowMembershipOptions] = useState(false);


  {/* const [activeIndex, setActiveIndex] = useState(0);*/}
  // Inside your component, below your state declarations
const carouselItems = [
  { text: `"This album changed my life!"`, name: "Alice" },
  { text: `"Incredible soundscapes and emotion."`, name: "Bob" },
  { text: `"A masterpiece of rhythm and melody."`, name: "Charlie" },
  { text: `"The energy is unmatched."`, name: "Dana" },
  { text: `"Can't stop listening to this."`, name: "Eli" },
  { text: `"A journey for the ears and soul."`, name: "Fay" },
];

const [items, setItems] = useState([...carouselItems]);
const [activeIndex, setActiveIndex] = useState(0);
const [selectedMemberships, setSelectedMemberships] = useState<string[]>([]);

const toggleMembership = (type: string) => {
  setSelectedMemberships(prev =>
    prev.includes(type)
      ? prev.filter(item => item !== type)
      : [...prev, type]
  );
};


const loopItems = [...items, ...items]; // duplicate array for smooth infinite scroll


useEffect(() => {
  const interval = setInterval(() => {
    setActiveIndex(prev => (prev + 1) % items.length);
  }, 3000);
  return () => clearInterval(interval);
}, []); // empty dependency array



  




  if (!product) {
  notFound();
  return null;
}

// General helper to add any product to cart in localStorage and open popup
const addToCartItem = (prod: {
  id: number;
  title?: string;
  price: number | string;
  image?: string;
}, qty: number = 1) => {
  // normalize incoming product
  const id = prod.id;
  const title = prod.title ?? (prod as any).title ?? `Product ${id}`;
  // price could be string like "$12.99" — convert to number
  const priceNum =
    typeof prod.price === "string"
      ? parseFloat((prod.price as string).replace(/\$/g, ""))
      : (prod.price as number);

  const image = prod.image ?? (prod as any).image ?? "/placeholder.jpg";

  const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");

  const existingIndex = existingCart.findIndex((it: any) => it.id === id);
  if (existingIndex > -1) {
    existingCart[existingIndex].quantity += qty;
  } else {
    existingCart.push({
      id,
      title,
      price: priceNum,
      image,
      quantity: qty,
    });
  }

  localStorage.setItem("cart", JSON.stringify(existingCart));

  // Keep showing popup so user sees confirmation
  setShowCartPopup(true);
};




  return (
  <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
    {/* Product Section */}
    <div className="flex flex-col md:flex-row w-full max-w-5xl">
      {/* Image on the left */}
      <div className="md:w-1/2 relative h-80 md:h-auto">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Description on the right */}
      <div className="p-8 md:w-1/2 flex flex-col justify-center min-h-[550px]">
        <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
        <p className="text-gray-700 mb-4">{product.description}</p>

        {/* Quantity Selector */}
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-1 border border-gray-300 text-black hover:bg-gray-100 transition"
          >
            –
          </button>
          <span className="text-lg font-medium">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-1 border border-gray-300 text-black hover:bg-gray-100 transition"
          >
            +
          </button>
        </div>

        {/* Price */}
        <p className="text-xl font-bold">
          ${totalPrice}{" "}
          <span className="text-sm font-normal text-gray-500 ml-1">
            (Qty: {quantity})
          </span>
        </p>
        <p className="text-sm text-blue-400 mt-1">
          Spend $50 to unlock free shipping.
        </p>

        {/* Buttons */}
        <div className="flex w-full gap-4 mt-6">
          <button
  className="flex-1 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
  onClick={() => addToCartItem({ id: product.id, title: product.title, price: product.price, image: product.image }, quantity)}
>
  Add to Cart
</button>



          <button className="flex-1 bg-white text-black border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition">
            Buy Now
          </button>
        </div>
      </div>
    </div>
    
    {/* Add to Cart Popup */}
{showCartPopup && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
    <div className="bg-white w-3/5 h-5/6 rounded-xl p-6 relative flex flex-col">
  <div className="flex-1 overflow-y-auto">

      
      {/* Top: "X items added" */}
      <div className="text-lg font-semibold mb-4">
        {quantity} item{quantity > 1 ? "s" : ""} added to your cart
      </div>

      {/* Middle: Image and title/price */}
      <div className="flex flex-row items-start gap-6 flex-1">
        {/* Product Image */}
        <div className="w-1/3 h-40 relative">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover rounded-lg"
          />
        </div>

        {/* Title and Total Price */}
        <div className="flex flex-col justify-between flex-1">
          <div>
            <h2 className="text-xl font-bold">{product.title}</h2>
          </div>
          <div className="flex justify-between items-center mt-4">
            <p className="text-lg font-semibold">
              ${totalPrice}
            </p>

            {/* View Cart Button */}
            <button
  onClick={() => {
    setShowCartPopup(false); // close the popup first
    router.push("/cart");     // navigate to /cart page
  }}
  className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
>
  View Cart
</button>

          </div>
          {/* Membership Discount Section */}
<div className="mt-6 flex flex-col items-start w-full max-w-md">
  <h3 className="text-lg font-bold mb-2">Unlock 20% Membership Discount</h3>

  {/* Digital Membership */}
  <label className="flex justify-between items-center w-full mb-2 cursor-pointer">
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        className="w-5 h-5 accent-black"
        checked={selectedMemberships.includes('digital')}
        onChange={() => toggleMembership('digital')}
      />
      <span>Digital Membership</span>
    </div>
    <span className="font-semibold">$5.00</span>
  </label>

  {/* Maison Pass */}
  <label className="flex justify-between items-center w-full cursor-pointer">
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        className="w-5 h-5 accent-black"
        checked={selectedMemberships.includes('maison')}
        onChange={() => toggleMembership('maison')}
      />
      <span>Maison Pass</span>
    </div>
    <span className="font-semibold">$20.00</span>
  </label>

  {/* Add the clickable text */}
  <button
    onClick={() => setShowMembershipOptions(true)}
    className="text-blue-500 mt-3 flex items-center gap-1 text-sm hover:underline"
  >
    See all options →
  </button>
</div>
{/* Membership Options Pop-up */}
{showMembershipOptions && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
    <div className="bg-white w-3/5 h-5/6 rounded-xl p-6 relative flex flex-col">
      <h2 className="text-xl font-bold mb-4">Membership Options</h2>
      {/* Add any content for the membership options here */}
      <div className="flex gap-6 overflow-y-auto flex-1">
  {/* Column 1 */}
  <div className="flex-1 flex flex-col items-center bg-gray-50 p-4 rounded-lg">
    <Image
      src="/membership1.jpg"
      alt="Digital Membership"
      width={200}
      height={120}
      className="object-cover rounded-md mb-2"
    />
    <p className="text-xl font-bold mb-2">$5.00</p>
    <button
  className="bg-black text-white px-4 py-2 rounded-lg mb-2 hover:bg-gray-800 w-full"
  onClick={() => addToCartItem({ id: 1001, title: "Digital Membership", price: 5.0, image: "/membership1.jpg" }, 1)}
>
  Add to Cart
</button>

    <ul className="list-disc list-inside text-sm mb-2">
      <li>Access to digital content</li>
      <li>Exclusive updates</li>
      <li>Monthly newsletter</li>
    </ul>
    <p className="text-gray-600 text-sm">Duration: 1 Month</p>
  </div>

  {/* Column 2 */}
  <div className="flex-1 flex flex-col items-center bg-gray-50 p-4 rounded-lg">
    <Image
      src="/membership2.jpg"
      alt="Maison Pass"
      width={200}
      height={120}
      className="object-cover rounded-md mb-2"
    />
    <p className="text-xl font-bold mb-2">$20.00</p>
    <button
  className="bg-black text-white px-4 py-2 rounded-lg mb-2 hover:bg-gray-800 w-full"
  onClick={() => addToCartItem({ id: 1002, title: "Digital Membership", price: 5.0, image: "/membership1.jpg" }, 1)}
>
  Add to Cart
</button>

    <ul className="list-disc list-inside text-sm mb-2">
      <li>All digital content included</li>
      <li>Early access to albums</li>
      <li>Exclusive merchandise discounts</li>
    </ul>
    <p className="text-gray-600 text-sm">Duration: 12 Months</p>
  </div>
</div>


      {/* Close Button */}
      <button
        onClick={() => setShowMembershipOptions(false)}
        className="absolute top-3 right-3 text-gray-500 hover:text-black text-2xl font-bold"
      >
        &times;
      </button>
    </div>
  </div>
)}


{/* Related Products Section */}
<div className="mt-6 flex flex-col items-start w-full"> {/* added items-start */}
  <h3 className="text-lg font-bold mb-4">Related Products</h3>
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
    {[
      { id: 1, title: "Sonder (Deluxe Edition)", price: "$12.99", image: "/album1.jpg" },
      { id: 2, title: "Amue", price: "$10.99", image: "/album2.jpg" },
      { id: 3, title: "Beautiful Chaos", price: "$9.99", image: "/album3.jpg" },
      { id: 4, title: "Future Sounds", price: "$11.99", image: "/album4.jpg" },
    ].map((product) => (
      <div key={product.id} className="flex flex-col items-start"> {/* items-start keeps it left-aligned */}
        <a href={`/shop/${product.id}`} className="overflow-hidden w-full">
          <Image
            src={product.image}
            alt={product.title}
            width={100}
            height={70}
            className="object-cover w-full h-auto rounded-md transform transition-transform duration-300 hover:scale-105"
          />
        </a>
        <h4 className="text-sm font-medium mt-2">{product.title}</h4>
        <p className="text-sm font-bold">{product.price}</p>
        <button
  className="bg-black text-white px-3 py-1 rounded-lg mt-1 hover:bg-gray-800 transition w-full text-center"
  onClick={() => addToCartItem({ id: product.id, title: product.title, price: product.price, image: product.image }, 1)}
>
  Add to Cart
</button>

      </div>
    ))}
  </div>
</div>



        </div>
      </div>
  </div> {/* Close scrollable content wrapper */}

      {/* Close Icon (optional) */}
      <button
        onClick={() => setShowCartPopup(false)}
        className="absolute top-3 right-3 text-gray-500 hover:text-black text-2xl font-bold"
      >
        &times;
      </button>
    </div>
  </div>
)}


    {/* Product Info Tabs Section */}
    <div className="flex w-full max-w-5xl mt-12 gap-6">
  {/* Left: Tab Section */}
  <section className="flex-1 border-t border-gray-200">

  {/* Horizontal Menu */}
  <div className="flex overflow-x-auto border-b border-gray-200">
    {["Details", "Reviews", "FAQs / Q&A", "Add-on Savings", "Product Family"].map((tab) => (
  <button
    key={tab}
    type="button"
    onClick={(e) => {
      e.preventDefault(); // stops jump/focus behavior
      e.stopPropagation();
      setActiveTab(tab);
    }}
    className={`px-6 py-3 text-sm font-medium text-gray-600 hover:text-black whitespace-nowrap border-b-2 transition ${
      activeTab === tab ? "border-black text-black" : "border-transparent"
    } focus:outline-none`} // removes blue focus ring that can cause slight jump
  >
    {tab}
  </button>
))}


  </div>

  {/* Content Area */}
  <div className="p-6 text-gray-700 text-sm min-h-[300px] transition-all duration-300">
  {activeTab === "Details" && (
    <div className="space-y-4">
    <p>
      Crafted over two transformative years, this album is more than a collection of tracks —
      it’s a sonic journey through emotion, isolation, and rediscovery. Each song was sculpted
      with an ear for depth and subtlety, creating a landscape where every sound feels intentional,
      yet spontaneous. It’s an experience designed to evolve with each listen.
    </p>

    <p>
      The project blends analog warmth with digital precision. Layers of synths, field recordings,
      and intricate percussion merge into something intimate yet cinematic. From deep, breathing
      basslines to shimmering pads that feel like light breaking through water, this body of work
      aims to blur the line between what is organic and what is synthesized.
    </p>

    <p>
      At its core, the record is about movement — not just rhythmically, but emotionally.
      The tracks shift between hope and melancholy, chaos and calm, exploring the tension
      between structure and improvisation. Every transition was designed to reflect how
      feelings can contradict each other but still coexist beautifully.
    </p>

    <p>
      Whether experienced through headphones in solitude or through a sound system that fills
      the room, this album invites you to slow down, breathe, and lose yourself for a moment.
      It’s an exploration of connection through sound — personal, cinematic, and deeply human.
    </p>
  </div>
)}

    {activeTab === "Reviews" && (
      <div>
        <p className="mb-2">★ ★ ★ ★ ☆ — “Absolutely stunning production!”</p>
        <p>★ ★ ★ ★ ★ — “One of the best sonic journeys of the year.”</p>
      </div>
    )}

    {activeTab === "FAQs / Q&A" && (
      <div>
        <p className="font-medium">Q: Is this available on vinyl?</p>
        <p className="mb-3">A: Yes, limited edition vinyl is available while stocks last.</p>
        <p className="font-medium">Q: Does it include bonus tracks?</p>
        <p>A: The Deluxe Edition includes 3 unreleased songs.</p>
      </div>
    )}

    {activeTab === "Add-on Savings" && (
  <div className="flex flex-col gap-6">
    {/* Horizontal images with + and = */}
    <div className="flex items-center gap-4 overflow-x-auto">
      <Image src="/addon1.jpg" alt="Addon 1" width={80} height={80} className="rounded-lg" />
      <span className="text-xl font-bold">+</span>
      <Image src="/addon2.jpg" alt="Addon 2" width={80} height={80} className="rounded-lg" />
      <span className="text-xl font-bold">+</span>
      <Image src="/addon3.jpg" alt="Addon 3" width={80} height={80} className="rounded-lg" />
      <span className="text-xl font-bold">=</span>
      <Image src="/addon-result.jpg" alt="Result" width={80} height={80} className="rounded-lg" />
    </div>

    {/* Total price + Add to cart button */}
    <div className="flex items-center gap-4 mt-4">
      <p className="text-lg font-bold">$99.99</p> {/* static value */}
      <button
  onClick={() =>
    addToCartItem({
      id: 101, // give a unique ID for this add-on
      title: "Add-on Savings Pack",
      price: 99.99,
      image: "/images/addon.jpg", // update with your real image
    })
  }
  className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
>
  Add to Cart
</button>

    </div>

    {/* Vertical list of clickable product texts */}
    <div className="flex flex-col gap-2 mt-4">
      {[
        { id: 10, title: "Addon A" },
        { id: 11, title: "Addon B" },
        { id: 12, title: "Addon C" },
      ].map((item) => (
        <a
          key={item.id}
          href={`/shop/${item.id}`}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          {item.title}
        </a>
      ))}
    </div>
  </div>
)}

    {activeTab === "Product Family" && (
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
    {[
      { id: 3001, title: "Sonder (Deluxe Edition)", price: "$12.99", image: "/album1.jpg" },
      { id: 3002, title: "Amue", price: "$10.99", image: "/album2.jpg" },
      { id: 3003, title: "Beautiful Chaos", price: "$9.99", image: "/album3.jpg" },
    ].map((product) => (
      <div key={product.id} className="flex flex-col items-start">
        <Image
          src={product.image}
          alt={product.title}
          width={100}
          height={70}
          className="object-cover w-full h-auto rounded-md transform transition-transform duration-300 hover:scale-105"
        />
        <h4 className="text-sm font-medium mt-2">{product.title}</h4>
        <p className="text-sm font-bold">{product.price}</p>
        <button
          onClick={() =>
            addToCartItem({ id: product.id, title: product.title, price: product.price, image: product.image }, 1)
          }
          className="bg-black text-white px-3 py-1 rounded-lg mt-1 hover:bg-gray-800 transition w-full text-center"
        >
          Add to Cart
        </button>
      </div>
    ))}
  </div>
)}


  </div>

  </section>  {/* End of Tab Section */}

  {/* Right: Vertical Carousel */}
<div className="w-1/3 h-80 overflow-hidden relative">
  <div
    className="flex flex-col transition-transform duration-400 ease-in-out"
    style={{ transform: `translateY(-${activeIndex * 80}px)` }}
  >
    {loopItems.map((item, i) => (
      <div
        key={i}
        className="h-20 flex flex-col items-center justify-center text-center"
      >
        <p className="text-sm italic mb-1">{item.text}</p>
        <p className="text-xs font-semibold italic">{item.name}</p>
      </div>
    ))}
  </div>
</div>


</div> {/* Close flex wrapper */}


  </main>
);