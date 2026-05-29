"use client";

import { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { restaurants, MenuItem } from "@/lib/data";

export default function RestaurantPage() {
  const { slug } = useParams();
  const restaurant = restaurants.find((r) => r.slug === slug);

  const [cart, setCart] = useState<{ item: MenuItem; qty: number }[]>([]);

  if (!restaurant) return notFound();

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.name === item.name);
      if (existing) {
        return prev.map((c) =>
          c.item.name === item.name ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const removeFromCart = (itemName: string) => {
    setCart((prev) =>
      prev
        .map((c) => (c.item.name === itemName ? { ...c, qty: c.qty - 1 } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
  const subtotal = cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);

  const getQty = (itemName: string) =>
    cart.find((c) => c.item.name === itemName)?.qty ?? 0;

  return (
    <main className="restaurant-page">
      {/* Header Banner */}
      <div className="restaurant-banner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={restaurant.img} alt={restaurant.name} className="banner-img" />
        <div className="banner-overlay">
          <Link href="/" className="back-link">← Back</Link>
          <h1>{restaurant.name}</h1>
          <div className="restaurant-meta">
            <span>⭐ {restaurant.rating}</span>
            <span>🕐 {restaurant.deliveryTime}</span>
            <span>🍽 {restaurant.cuisine}</span>
            <span className="discount-badge">{restaurant.discount}</span>
          </div>
        </div>
      </div>

      <div className="restaurant-layout">
        {/* Menu */}
        <section className="menu-section">
          <h2>Menu</h2>
          <div className="menu-list">
            {restaurant.menu.map((item) => {
              const qty = getQty(item.name);
              return (
                <div className="menu-item" key={item.name}>
                  <div className="menu-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <span className="menu-price">Rs. {item.price}</span>
                  </div>
                  <div className="menu-item-controls">
                    {qty === 0 ? (
                      <button className="add-btn" onClick={() => addToCart(item)}>
                        Add
                      </button>
                    ) : (
                      <div className="qty-controls">
                        <button onClick={() => removeFromCart(item.name)}>−</button>
                        <span>{qty}</span>
                        <button onClick={() => addToCart(item)}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cart Summary */}
        <aside className="cart-section">
          <h2>Your Cart</h2>
          {cart.length === 0 ? (
            <p className="empty-cart">No items added yet.</p>
          ) : (
            <>
              <ul className="cart-list">
                {cart.map((c) => (
                  <li key={c.item.name} className="cart-item">
                    <div>
                      <span className="cart-item-name">{c.item.name}</span>
                      <span className="cart-item-qty"> x{c.qty}</span>
                    </div>
                    <span className="cart-item-price">
                      Rs. {c.item.price * c.qty}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="cart-divider" />
              <div className="cart-row">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="cart-row">
                <span>Subtotal</span>
                <span>Rs. {subtotal}</span>
              </div>
              <div className="cart-row">
                <span>Delivery</span>
                <span>Rs. 99</span>
              </div>
              <div className="cart-row cart-total">
                <span>Total</span>
                <span>Rs. {subtotal + 99}</span>
              </div>
              {subtotal < restaurant.minOrder && (
                <p className="min-order-warning">
                  Min. order Rs. {restaurant.minOrder} (Rs.{" "}
                  {restaurant.minOrder - subtotal} more)
                </p>
              )}
              <button
                className="checkout-btn"
                disabled={subtotal < restaurant.minOrder}
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </aside>
      </div>
    </main>
  );
}
