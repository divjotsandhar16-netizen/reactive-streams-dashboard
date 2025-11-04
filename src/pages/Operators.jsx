import React, { useEffect, useState } from "react";
import OperatorCard from "../components/OperatorCard";
import { from, of, merge, zip, concat } from "rxjs";
import { map, filter, mergeMap, reduce, delay } from "rxjs/operators";
import { FaProjectDiagram, FaFilter, FaRandom, FaCalculator, FaStream, FaLink, FaPlay } from "react-icons/fa";
import ChartDisplay from "../components/ChartDisplay";

/**
 * This page runs RxJS demo streams and shows outputs.
 * Now includes an interactive “Operator Simulator” pane below cards.
 */
export default function Operators() {
  const [results, setResults] = useState({
    map: [], filter: [], flatMap: [], reduce: null, merge: [], zip: [], concat: []
  });
  const [chartData, setChartData] = useState([]);

  // For the Operator Simulator
  const [inputArray, setInputArray] = useState("[1,2,3,4,5]");
  const [selectedOp, setSelectedOp] = useState("map");
  const [simOutput, setSimOutput] = useState("");

  useEffect(() => {
    const push = (key, value) => {
      setResults(prev => {
        const copy = { ...prev };
        if (Array.isArray(prev[key])) copy[key] = [...prev[key], value];
        else copy[key] = value;
        return copy;
      });
    };

    from([1, 2, 3, 4, 5]).pipe(map(x => x * x)).subscribe(v => push("map", v));
    from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).pipe(filter(x => x % 2 === 0)).subscribe(v => push("filter", v));
    from(["A", "B", "C"]).pipe(mergeMap(letter => of(letter + "1", letter + "2").pipe(delay(60)))).subscribe(v => push("flatMap", v));
    from([10, 20, 30]).pipe(reduce((acc, val) => acc + val, 0)).subscribe(v => push("reduce", v));
    merge(of("A", "B", "C").pipe(delay(10)), of("1", "2", "3").pipe(delay(30))).subscribe(v => push("merge", v));
    zip(of("X", "Y", "Z"), of(100, 200, 300)).subscribe(([a, b]) => push("zip", `${a}:${b}`));
    concat(of("first-1", "first-2"), of("second-1", "second-2")).subscribe(v => push("concat", v));

    const t = setTimeout(() => {
      setChartData([
        { step: "input", value: 5 },
        { step: "map (square)", value: 5 },
        { step: "filter (even)", value: 5 },
        { step: "flatMap (expand)", value: 6 },
        { step: "reduce (aggregate)", value: 1 },
      ]);
    }, 500);
    return () => clearTimeout(t);
  }, []);

  // 🔄 SIMULATOR LOGIC
  const runSimulation = () => {
    try {
      const parsed = eval(inputArray); // simple array parsing
      if (!Array.isArray(parsed)) {
        setSimOutput("❌ Please enter a valid array like [1,2,3,4]");
        return;
      }

      let result = [];
      switch (selectedOp) {
        case "map":
          from(parsed).pipe(map(x => x * 2)).subscribe(v => result.push(v));
          break;
        case "filter":
          from(parsed).pipe(filter(x => x % 2 === 0)).subscribe(v => result.push(v));
          break;
        case "reduce":
          from(parsed).pipe(reduce((a, b) => a + b, 0)).subscribe(v => result = v);
          break;
        case "flatMap":
          from(parsed).pipe(mergeMap(x => of(x, x * 10))).subscribe(v => result.push(v));
          break;
        default:
          result = [];
      }
      setTimeout(() => setSimOutput(JSON.stringify(result)), 200);
    } catch (e) {
      setSimOutput("❌ Invalid input array");
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 20 }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ marginTop: 0 }}>Operators — examples & live output</h2>
          <p style={{ color: "var(--muted)" }}>
            Each card below contains a short description, code snippet, and the live output produced by RxJS observables run in this demo page.
          </p>

          <div className="operators-panel" style={{ marginTop: 14 }}>
            <OperatorCard icon={<FaProjectDiagram />} name="map()" description="Transforms each emitted item by applying a function." code={`from([1,2,3,4,5]).pipe(map(x => x*x))`} output={results.map.length ? results.map.join(", ") : "running..."} />
            <OperatorCard icon={<FaFilter />} name="filter()" description="Filters items that satisfy a condition." code={`from([1..10]).pipe(filter(x => x % 2 === 0))`} output={results.filter.length ? results.filter.join(", ") : "running..."} />
            <OperatorCard icon={<FaRandom />} name="flatMap()" description="Expands each item into an inner observable then flattens." code={`from(['A','B','C']).pipe(mergeMap(x => of(x+'1', x+'2').pipe(delay(60))))`} output={results.flatMap.length ? results.flatMap.join(", ") : "running..."} />
            <OperatorCard icon={<FaCalculator />} name="reduce()" description="Accumulates emitted items into a single result." code={`from([10,20,30]).pipe(reduce((acc,val)=>acc+val, 0))`} output={results.reduce !== null ? results.reduce : "running..."} />
            <OperatorCard icon={<FaStream />} name="merge()" description="Merges multiple streams concurrently, emitting as values arrive." code={`merge(of('A','B'), of('1','2'))`} output={results.merge.length ? results.merge.join(", ") : "running..."} />
            <OperatorCard icon={<FaLink />} name="zip()" description="Pairwise combines emissions from multiple observables by index." code={`zip(of('X','Y'), of(100,200)).subscribe(([a,b]) => ...)`} output={results.zip.length ? results.zip.join(", ") : "running..."} />
            <OperatorCard icon={<FaLink />} name="concat()" description="Concatenates observables sequentially." code={`concat(of('a','b'), of('1','2'))`} output={results.concat.length ? results.concat.join(", ") : "running..."} />
          </div>

          {/* 🧠 NEW — Operator Simulator Section */}
          <div style={{
            marginTop: 40,
            padding: 20,
            background: "rgba(30,30,40,0.7)",
            border: "1px solid rgba(0,255,255,0.2)",
            borderRadius: "12px",
            boxShadow: "0 0 12px rgba(0,255,255,0.3)",
            backdropFilter: "blur(10px)"
          }}>
            <h3 style={{ color: "#00e6e6" }}>⚙️ Operator Simulator</h3>
            <p style={{ color: "#aaa", fontSize: 14, marginBottom: 10 }}>
              Try out an operator yourself — enter an array and choose an operator.
            </p>

            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <input
                type="text"
                value={inputArray}
                onChange={(e) => setInputArray(e.target.value)}
                placeholder="[1,2,3,4,5]"
                style={{
                  flex: 1,
                  background: "#111",
                  color: "#0ff",
                  border: "1px solid #0ff",
                  borderRadius: 6,
                  padding: "8px 12px",
                  fontFamily: "monospace"
                }}
              />
              <select
                value={selectedOp}
                onChange={(e) => setSelectedOp(e.target.value)}
                style={{
                  background: "#111",
                  color: "#0ff",
                  border: "1px solid #0ff",
                  padding: "8px 12px",
                  borderRadius: 6
                }}
              >
                <option value="map">map()</option>
                <option value="filter">filter()</option>
                <option value="reduce">reduce()</option>
                <option value="flatMap">flatMap()</option>
              </select>
              <button
                onClick={runSimulation}
                style={{
                  background: "linear-gradient(90deg,#00f2ff,#0077ff)",
                  color: "#fff",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: 6,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontWeight: "600"
                }}
              >
                <FaPlay /> Run
              </button>
            </div>

            <div style={{
              marginTop: 15,
              background: "#0a0a0f",
              borderRadius: 6,
              padding: "10px 12px",
              color: "#0ff",
              fontFamily: "monospace",
              fontSize: 15,
              border: "1px solid rgba(0,255,255,0.2)"
            }}>
              Output → {simOutput || "waiting..."}
            </div>
          </div>
        </div>

        <aside style={{ width: 420 }}>
          <div style={{ position: "sticky", top: 20 }}>
            <div className="chart-card">
              <h4 style={{ margin: "0 0 6px 0", color: "#bfeef7" }}>Operator Flow Chart</h4>
              <div style={{ color: "var(--muted)", marginBottom: 10 }}>Visual representation of how stream content evolves</div>
              <ChartDisplay data={chartData} />
            </div>
            <div style={{ height: 16 }}></div>
            <div className="chart-card">
              <h4 style={{ margin: "0 0 6px 0", color: "#bfeef7" }}>Notes & Explanation</h4>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>
                <strong>map</strong> transforms each element. <br />
                <strong>filter</strong> removes elements that don't match. <br />
                <strong>flatMap</strong> expands values into inner async streams. <br />
                <strong>reduce</strong> aggregates into a single result.
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
