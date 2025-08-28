import React from "react";
import "./App.css";

const App = () => {
  const data = [
    { day: "mon", amount: 17.45 },
    { day: "tue", amount: 34.91 },
    { day: "wed", amount: 52.36 },
    { day: "thu", amount: 31.07 },
    { day: "fri", amount: 23.39 },
    { day: "sat", amount: 43.28 },
    { day: "sun", amount: 25.48 },
  ];

  const maxAmount = Math.max(...data.map((item) => item.amount));

  return (
    <div className="app">
      {/* Balance Card */}
      <div className="balance-card">
        <div>
          <p className="balance-text">My balance</p>
          <h2 className="balance-amount">$921.48</h2>
        </div>
        <div className="circle"></div>
      </div>

      {/* Chart Card */}
      <div className="chart-card">
        <h3>Spending - Last 7 days</h3>
        <div className="bars">
          {data.map((item) => (
            <div key={item.day} className="bar-group">
              <div
                className={`bar ${item.amount === maxAmount ? "max" : ""}`}
                style={{ height: `${item.amount * 3}px` }}
              ></div>
              <span className="day">{item.day}</span>
            </div>
          ))}
        </div>
        <hr />
        <div className="footer">
          <div>
            <p className="label">Total this month</p>
            <h2 className="total">$478.33</h2>
          </div>
          <div className="change">
            <p className="percent">+2.4%</p>
            <p className="from-last">from last month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
