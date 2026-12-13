import React, { useState } from "react";
import { Link } from "react-router-dom";

const Funds = () => {
  const [availableMargin, setAvailableMargin] = useState(4043.1);
  const [usedMargin, setUsedMargin] = useState(3757.3);

  const handleAddFunds = () => {
    setAvailableMargin((prev) => Number((prev + 1000).toFixed(2)));
    alert("₹1,000 demo funds added!");
  };

  const handleWithdraw = () => {
    if (availableMargin < 500) {
      alert("Insufficient available margin to withdraw ₹500");
      return;
    }
    setAvailableMargin((prev) => Number((prev - 500).toFixed(2)));
    alert("₹500 demo withdrawal requested!");
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <Link
          to="#"
          className="btn btn-green"
          onClick={(e) => {
            e.preventDefault();
            handleAddFunds();
          }}
        >
          Add funds
        </Link>
        <Link
          to="#"
          className="btn btn-blue"
          onClick={(e) => {
            e.preventDefault();
            handleWithdraw();
          }}
        >
          Withdraw
        </Link>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{availableMargin.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{usedMargin.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{availableMargin.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>4,043.10</p>
            </div>
            <div className="data">
              <p>Previous balance</p>
              <p>3,736.40</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>4,064.00</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link
              to="#"
              className="btn btn-blue"
              onClick={(e) => {
                e.preventDefault();
                alert("Commodity account opening coming soon!");
              }}
            >
              Open Account
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;