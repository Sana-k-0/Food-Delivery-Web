export default function AboutPage() {
  return (
    <main className="page-top">
      <div className="about-section">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/ab.jpg" alt="About Food Bank" />
      </div>

      <h1 className="about-title-1">Food Bank: From food delivery to your</h1>
      <h1 className="about-title-2">daily convenience companion.</h1>

      <div className="about-body">
        <p>
          A subsidiary of Delivery Hero, foodpanda launched in Singapore in 2014 as a food delivery platform.
          Dedicated to helping customers get their tasty favourites fast, it quickly won the hearts and minds of
          customers in APAC.
          <br /><br />
          Powered by tech and operational excellence, foodpanda has been growing its quick-commerce footprint in
          more than 400 cities across 11 markets in Asia – Singapore, Hong Kong, Thailand, Malaysia, Pakistan,
          Taiwan, Philippines, Bangladesh, Laos, Cambodia, and Myanmar.
          <br /><br />
          Thanks to dedicated partners, riders, and a team united by shared values, foodpanda is now providing
          millions with a convenient way to get food and groceries in a few taps.
        </p>

        <h2>Our values</h2>

        <p>
          <b>Prioritise, decide, deliver</b><br />
          <b>Start with customer, end with customer</b><br />
          <b>Own it end-to-end</b><br />
          <b>Plan for tomorrow, focus on today</b>
        </p>
      </div>
    </main>
  );
}
