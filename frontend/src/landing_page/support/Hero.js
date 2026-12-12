import React, { useState } from "react";

function Hero() {
  const [searchQuery, setSearchQuery] = useState("");

  const quickLinks = [
    "Track account opening",
    "Track segment activation",
    "Intraday margins",
    "Kite user manual",
  ];

  const featuredItems = [
    "Current Takeovers and Delisting - January 2024",
    "Latest Intraday leverages - MIS & CO",
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Connect searchQuery to your ticket/FAQ filter logic here
  };

  return (
    <section
      className="container-fluid text-white py-4 py-md-5"
      id="supportHero"
      style={{
        background: "linear-gradient(135deg, #2b6cb0 0%, #387ed1 100%)",
      }}
    >
      <div className="container">
        <div
          className="d-flex justify-content-between align-items-center py-2 mb-4 border-bottom border-white border-opacity-25"
          id="supportWrapper"
        >
          <h4 className="m-0 fw-semibold">Support Portal</h4>
          <a
            href="#track-tickets"
            className="text-white text-decoration-underline small"
          >
            Track Tickets
          </a>
        </div>

        <div className="row g-4 g-lg-5 align-items-start py-2">
          <div className="col-12 col-lg-6">
            <h1 className="fs-4 fs-md-3 fw-normal mb-4 lh-base">
              Search for an answer or browse help topics to create a ticket
            </h1>

            <form onSubmit={handleSearchSubmit} className="mb-3">
              <input
                type="text"
                className="form-control form-control-lg border-0 shadow-sm"
                placeholder="Eg. how do I activate F&O"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ fontSize: "15px", padding: "14px 18px" }}
              />
            </form>

            <div className="d-flex flex-wrap gap-3 mt-3">
              {quickLinks.map((label, idx) => (
                <a
                  key={idx}
                  href="#help-topic"
                  className="text-white text-decoration-none border-bottom border-white border-opacity-50 pb-1"
                  style={{ fontSize: "13px" }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <h2 className="fs-4 fw-normal mb-3">Featured</h2>
            <ol className="ps-3 d-flex flex-column gap-3 mb-0">
              {featuredItems.map((item, idx) => (
                <li key={idx} style={{ fontSize: "14px", lineHeight: "1.6" }}>
                  <a
                    href="#featured-notice"
                    className="text-white text-decoration-underline"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;