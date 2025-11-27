import React from "react";

export default function JoinUs() {
  return (
    <section id="join-us" className="join-section">
      <div className="container">
        <p className="mini-title">Practice Advice</p>
        <h2 className="main-title">JOIN US</h2>
        <p className="description">
          Have questions or need assistance? Reach out to us through our team.
          We are here to help and ensure you have the best experience possible!
        </p>

        <form className="subscribe-form">
          <input type="email" placeholder="Your Email" />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
}
