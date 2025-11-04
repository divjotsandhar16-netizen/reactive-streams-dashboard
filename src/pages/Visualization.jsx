import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { from } from "rxjs";
import { map, filter, reduce, delay, concatMap } from "rxjs/operators";
import "./Visualization.css";

const Visualization = () => {
  const [stage, setStage] = useState("Starting Stream...");
  const [streamData, setStreamData] = useState([]);
  const [finalOutput, setFinalOutput] = useState(null);

  useEffect(() => {
    const inputData = [1, 2, 3, 4, 5, 6];
    setStage("Original Stream: [1, 2, 3, 4, 5, 6]");
    setStreamData(inputData.map((v) => ({ value: v })));

    const observable = from(inputData).pipe(
      concatMap((val) => from([val]).pipe(delay(500))), // delay for animation
      filter((x) => x % 2 === 0),
      map((x) => x * 10),
      reduce((acc, x) => acc + x, 0)
    );

    observable.subscribe({
      next: (result) => {
        setStage("Reduce Operator: Summing up...");
        setFinalOutput(result);
      },
      complete: () => setStage("Completed Stream ✅"),
    });
  }, []);

  return (
    <div className="visualization-container">
      <h1>Reactive Stream Visualization</h1>
      <p className="stage-text">{stage}</p>

      <div className="chart-section">
        <div className="chart-card">
          <h3>Data Transformation Flow</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={streamData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="value" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#00e0ff"
                strokeWidth={3}
                dot={{ fill: "#00ffff", r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Operator Summary</h3>
          <ul className="operator-list">
            <li>
              <span className="op">filter(x % 2 === 0):</span> keeps only even
              numbers → [2,4,6]
            </li>
            <li>
              <span className="op">map(x * 10):</span> multiplies values → [20,
              40, 60]
            </li>
            <li>
              <span className="op">reduce(sum):</span> combines all → 120
            </li>
          </ul>
        </div>
      </div>

      <div className="final-output">
        {finalOutput !== null && (
          <div className="glow-box">
            <h2>Final Output</h2>
            <p>{finalOutput}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Visualization;
