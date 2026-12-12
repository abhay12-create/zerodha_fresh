import React from "react";

function Brokerage() {
  const chargesNote = [
    "Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order.",
    "Digital contract notes will be sent via e-mail.",
    "Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.",
    "For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).",
    "For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).",
    "If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.",
  ];

  const chargeLinks = [
    "Securities/Commodities transaction tax",
    "Transaction/Turnover charges",
    "Call & trade",
    "Stamp charges",
    "NRI charges",
    "Account opening charges",
  ];

  return (
    <div className="container">
      <div className="row p-4 p-md-5 mt-5 border-top">
        <div className="col-12 col-md-8 p-3 p-md-4">
          <a href="#brokerage-calculator" className="text-decoration-none">
            <h3 className="fs-5 mb-3">Brokerage calculator</h3>
          </a>
          <ul
            className="text-muted ps-3 mb-0"
            style={{ lineHeight: "2.2", fontSize: "13px" }}
          >
            {chargesNote.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="col-12 col-md-4 p-3 p-md-4">
          <a href="#list-of-charges" className="text-decoration-none">
            <h3 className="fs-5 mb-3">List of charges</h3>
          </a>
          <ul
            className="list-unstyled ps-0 mb-0"
            style={{ lineHeight: "2.2", fontSize: "13px" }}
          >
            {chargeLinks.map((label, index) => (
              <li key={index}>
                <a href="#charges-detail" className="text-decoration-none">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;