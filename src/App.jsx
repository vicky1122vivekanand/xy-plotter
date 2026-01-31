import { useState } from "react";
import "./App.css";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function App() {
  const [x, setX] = useState("");
  const [y, setY] = useState("");
  const [xLabel, setXLabel] = useState("");
  const [yLabel, setYLabel] = useState("");

  const [points, setPoints] = useState([]);
  const [showGraph, setShowGraph] = useState(false);

  // Add point
  const addPoint = () => {
    if (x === "" || y === "") return;

    setPoints([
      ...points,
      {
        x: Number(x),
        y: Number(y),
      },
    ]);

    setX("");
    setY("");
  };

  // Edit point
  const editPoint = (index) => {
    const p = points[index];
    setX(p.x);
    setY(p.y);

    const newPoints = points.filter((_, i) => i !== index);
    setPoints(newPoints);
  };

  // Plot graph
  const plotGraph = () => {
    if (!xLabel || !yLabel || points.length === 0) return;
    setShowGraph(true);
  };

  return (
    <div className="app">
      <h1>XY Value Plotter</h1>

      {/* Axis Name Section */}
      <div className="card">
        <h2>Axis Names (Enter Once)</h2>

        <div className="row">
          <div className="form-group">
            <label>X Axis Name</label>
            <input
              type="text"
              placeholder="Example: Time"
              value={xLabel}
              onChange={(e) => setXLabel(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Y Axis Name</label>
            <input
              type="text"
              placeholder="Example: Speed"
              value={yLabel}
              onChange={(e) => setYLabel(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Input Section */}
      <div className="card">
        <h2>Add Values</h2>

        <div className="row">
          <div className="form-group">
            <label>X Value</label>
            <input
              type="number"
              placeholder="Enter X"
              value={x}
              onChange={(e) => setX(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Y Value</label>
            <input
              type="number"
              placeholder="Enter Y"
              value={y}
              onChange={(e) => setY(e.target.value)}
            />
          </div>
        </div>

        <button onClick={addPoint}>Add Value</button>
      </div>

      {/* Table Section */}
      <div className="card">
        <h2>Entered Values (Editable)</h2>

        {points.length === 0 ? (
          <p className="empty">No values added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>X</th>
                <th>Y</th>
                <th>Edit</th>
              </tr>
            </thead>
            <tbody>
              {points.map((p, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{p.x}</td>
                  <td>{p.y}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editPoint(i)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <button className="plot-btn" onClick={plotGraph}>
          Plot Graph
        </button>
      </div>

      {/* Chart Section */}
      {showGraph && (
        <div className="card chart-card">
          <h2>Graph</h2>

          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                type="number"
                dataKey="x"
                name={xLabel}
                label={{
                  value: xLabel,
                  position: "insideBottom",
                  offset: -5,
                }}
              />

              <YAxis
                type="number"
                dataKey="y"
                name={yLabel}
                label={{
                  value: yLabel,
                  angle: -90,
                  position: "insideLeft",
                }}
              />

              <Tooltip />

              <Scatter data={points} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}



