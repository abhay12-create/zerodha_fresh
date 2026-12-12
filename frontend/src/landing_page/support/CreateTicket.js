import React from "react";

const ticketCategories = [
  {
    title: "Account Opening",
    icon: "fa fa-plus-circle",
    links: [
      "Online Account Opening",
      "Offline Account Opening",
      "Company, Partnership and HUF Account",
      "NRI Account Opening",
      "Charges at Zerodha",
      "Zerodha IDFC FIRST Bank 3-in-1 Account",
      "Getting Started",
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa fa-user",
    links: [
      "Login credentials",
      "Your Profile",
      "Account modification and segment addition",
      "CMR & DP ID",
      "Nomination",
      "Transfer and conversion of shares",
    ],
  },
  {
    title: "Trading and Markets",
    icon: "fa fa-bar-chart",
    links: [
      "Trading FAQs",
      "Kite",
      "Margins",
      "Product and order types",
      "Corporate actions",
      "Kite features",
    ],
  },
  {
    title: "Funds",
    icon: "fa fa-credit-card",
    links: [
      "Fund withdrawal",
      "Adding funds",
      "Adding bank accounts",
      "eMandates",
    ],
  },
  {
    title: "Console",
    icon: "fa fa-circle-o-notch",
    links: [
      "IPO",
      "Portfolio",
      "Funds statement",
      "Profile",
      "Reports",
      "Referral program",
    ],
  },
  {
    title: "Coin",
    icon: "fa fa-circle-thin",
    links: [
      "Understanding mutual funds and Coin",
      "Coin app",
      "Coin web",
      "Transactions and reports",
      "National Pension Scheme (NPS)",
    ],
  },
];

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-3 p-md-5 mt-4 mb-5">
        <div className="col-12 mb-3">
          <h1 className="fs-2 fw-normal">
            To create a ticket, select a relevant topic
          </h1>
        </div>

        {ticketCategories.map((category, idx) => (
          <div key={idx} className="col-12 col-md-6 col-lg-4 p-3 p-md-4">
            <h4 className="fs-5 mb-3">
              <i className={category.icon} aria-hidden="true"></i>{" "}
              {category.title}
            </h4>
            <div className="d-flex flex-column gap-2">
              {category.links.map((label, linkIdx) => (
                <a
                  key={linkIdx}
                  href={`#ticket-${category.title.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-decoration-none"
                  style={{ fontSize: "14px" }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;