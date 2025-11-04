import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from "recharts";
import "./Home.css";

const Home = () => {
  const barData = [
    { name: "Medium", value: 5 },
    { name: "High", value: 7 },
    { name: "Critical", value: 4 },
  ];

  const pieData1 = [
    { name: "Open", value: 8 },
    { name: "In Progress", value: 5 },
    { name: "Ready", value: 3 },
  ];

  const pieData2 = [
    { name: "Atlas", value: 6 },
    { name: "TSE", value: 10 },
    { name: "Platform Eng", value: 8 },
  ];

  const lineData = [
    { month: "Jan", Atlas: 1, TSE: 2, Posh: 1 },
    { month: "Feb", Atlas: 3, TSE: 1, Posh: 2 },
    { month: "Mar", Atlas: 2, TSE: 3, Posh: 4 },
    { month: "Apr", Atlas: 4, TSE: 2, Posh: 3 },
    { month: "May", Atlas: 2, TSE: 3, Posh: 5 },
    { month: "Jun", Atlas: 3, TSE: 2, Posh: 1 },
  ];

  const COLORS = ["#00bcd4", "#8e44ad", "#f39c12"];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Engineering Services: Health and Performance</h1>
        <p>Live metrics of Reactive Streams, Operators, and System Health</p>
      </div>

      <div className="grid-container">
        {/* Top Row */}
        <div className="card large-box">
          <h3>Escalations by Components</h3>
          <div className="glow-buttons">
            {[
              "Data Streams",
              "Settings",
              "Data Sources, Relay",
              "Monitoring",
              "Notifications",
              "Dashboards"
            ].map((label, index) => (
              <button key={index} className="glow-btn">{label}</button>
            ))}
          </div>
        </div>

        <div className="card metric">
          <h4>Sprint Points Committed</h4>
          <p className="number">23</p>
        </div>

        <div className="card metric">
          <h4>Sprint Points Completed</h4>
          <p className="number">20</p>
        </div>

        {/* Middle Charts */}
        <div className="card wide">
          <h4>Bugs Fixed by Priority</h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Bar dataKey="value" fill="#00bcd4" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card small">
          <h4>Active Bugs by Status</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData1} dataKey="value" outerRadius={70} label>
                {pieData1.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card small">
          <h4>High Priority Bugs by Team</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData2} dataKey="value" outerRadius={70} label>
                {pieData2.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Graph */}
        <div className="card large">
          <h4>Escalations Trend by Team (Monthly)</h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="month" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Atlas" stroke="#00bcd4" strokeWidth={2} />
              <Line type="monotone" dataKey="TSE" stroke="#8e44ad" strokeWidth={2} />
              <Line type="monotone" dataKey="Posh" stroke="#f39c12" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Home;
