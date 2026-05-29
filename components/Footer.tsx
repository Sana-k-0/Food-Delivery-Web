import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contents">
        <h1 className="brand">Food Bank</h1>
        <p className="slogan">
          &ldquo;Delivering fresh meals to your doorstep,
          <br />
          fast and easy every time.&rdquo;
        </p>
      </div>

      <div className="footer-contents">
        <ul>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About Us</Link></li>
          <li><Link href="/contact">Contact Us</Link></li>
        </ul>
      </div>

      <div className="footer-contents">
        <ul className="contactDetails">
          <li><b>Email:</b> <a href="mailto:info@foodbank.com">info@foodbank.com</a></li>
          <li><b>Phone:</b> +92 300 2866098</li>
          <li><b>Address:</b> DHA, Karachi 75500, Pakistan</li>
        </ul>
      </div>
    </footer>
  );
}
