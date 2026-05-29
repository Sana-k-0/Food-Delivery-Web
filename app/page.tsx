import Link from "next/link";
import { restaurants } from "@/lib/data";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <div className="hero">
        <video autoPlay muted loop playsInline>
          <source src="/Assets/Online Food Delivery.mp4" type="video/mp4" />
        </video>
        <div className="hero-content">
          <h1>Delicious Food Delivered Fast</h1>
          <button>Order Now</button>
        </div>
      </div>

      {/* Restaurant Cards */}
      <div className="product">
        {restaurants.map((r) => (
          <div className="card" key={r.slug}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.img} alt={r.name} />
            <h2 className="heading">{r.name}</h2>
            <p className="pricing">{r.discount}</p>
            <Link href={`/restaurant/${r.slug}`} className="order-btn">
              Order Now
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
