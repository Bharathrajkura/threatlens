import { useEffect, useState } from "react";
import axios from "axios";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/history")
      .then(res => setHistory(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Scan History</h1>

      <div className="bg-slate-800 rounded-xl overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-700">
            <tr>
              <th className="p-3">URL</th>
              <th className="p-3">Risk</th>
              <th className="p-3">Confidence</th>
              <th className="p-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, index) => (
              <tr key={index} className="border-b border-slate-700">
                <td className="p-3">{item.url}</td>
                <td className={`p-3 ${
                  item.risk_level === "Malicious"
                    ? "text-red-400"
                    : "text-green-400"
                }`}>
                  {item.risk_level}
                </td>
                <td className="p-3">
                  {(item.confidence * 100).toFixed(2)}%
                </td>
                <td className="p-3">
                  {new Date(item.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
