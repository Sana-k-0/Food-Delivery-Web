export default function ContactPage() {
  return (
    <main className="page-content">
      <div className="contact-container">
        <h2>Contact Us</h2>

        <div className="form-group">
          <input type="text" placeholder="Your Name" required />
        </div>
        <div className="form-group">
          <input type="email" placeholder="Your Email" required />
        </div>
        <div className="form-group">
          <textarea rows={4} placeholder="Your Message" required />
        </div>

        <button className="form-submit-btn">Send</button>
      </div>
    </main>
  );
}
