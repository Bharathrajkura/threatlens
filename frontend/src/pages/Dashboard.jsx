import { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function Dashboard() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/history")
      .then(res => setHistory(res.data))
      .catch(err => console.log(err));
  }, []);

  const malicious = history.filter(h => h.risk_level === "Malicious").length;
  const safe = history.filter(h => h.risk_level === "Safe").length;

  const data = [
    { name: "Malicious", value: malicious },
    { name: "Safe", value: safe }
  ];

  const COLORS = ["#ef4444", "#22c55e"];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-slate-800 p-6 rounded-xl">
          <h3>Total Scans</h3>
          <p className="text-2xl">{history.length}</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl">
          <h3>Malicious</h3>
          <p className="text-2xl text-red-400">{malicious}</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl">
          <h3>Safe</h3>
          <p className="text-2xl text-green-400">{safe}</p>
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-xl">
        <PieChart width={300} height={300}>
          <Pie data={data} dataKey="value" outerRadius={100}>
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>
    </div>
  );
}
