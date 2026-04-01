import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("C");
  const [result, setResult] = useState(null);

  const toCelsius = (v, u) => {
    if (u === "C") return v;
    if (u === "F") return (v - 32) * 5/9;
    if (u === "K") return v - 273.15;
    if (u === "R") return (v - 491.67) * 5/9;
    if (u === "Re") return v * 5/4;
  };

  const convert = () => {
    let c = toCelsius(parseFloat(value), unit);
    setResult({
      Celsius: c,
      Fahrenheit: (c * 9/5) + 32,
      Kelvin: c + 273.15,
      Rankine: (c + 273.15) * 9/5,
      Reaumur: c * 4/5
    });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{width: "400px"}}>
        <h3 className="text-center">🌡️ Temperature Converter</h3>

        <input
          className="form-control mb-2"
          placeholder="Enter temperature"
          value={value}
          onChange={e => setValue(e.target.value)}
        />

        <select className="form-select mb-2" onChange={e => setUnit(e.target.value)}>
          <option value="C">Celsius</option>
          <option value="F">Fahrenheit</option>
          <option value="K">Kelvin</option>
          <option value="R">Rankine</option>
          <option value="Re">Reaumur</option>
        </select>

        <button className="btn btn-primary" onClick={convert}>Convert</button>

        {result && (
          <ul className="list-group mt-3">
            {Object.entries(result).map(([k, v]) => (
              <li className="list-group-item" key={k}>{k}: {v.toFixed(2)}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
