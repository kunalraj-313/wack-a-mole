import React from "react";
import { useAppSelector } from "../hooks/redux";
import "./ScoreTable.css";

const ScoreTable: React.FC = () => {
  const { hitRecords } = useAppSelector((state) => state.game);

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  const getResponseTimeColor = (time: number) => {
    if (time < 300) return "excellent";
    if (time < 500) return "good";
    if (time < 800) return "average";
    return "slow";
  };

  const averageResponseTime =
    hitRecords.length > 0
      ? Math.round(
          hitRecords.reduce((sum, record) => sum + record.responseTime, 0) /
            hitRecords.length
        )
      : 0;

  return (
    <div className="score-table-container">
      <div className="table-header">
        <h3>Response Time Log</h3>
        {hitRecords.length > 0 && (
          <div className="stats">
            <span className="stat">
              Total Hits: <strong>{hitRecords.length}</strong>
            </span>
            <span className="stat">
              Avg Response: <strong>{averageResponseTime}ms</strong>
            </span>
          </div>
        )}
      </div>

      <div className="table-wrapper">
        {hitRecords.length === 0 ? (
          <div className="empty-state">
            <p>🎯 Start playing to see your response times!</p>
          </div>
        ) : (
          <table className="score-table">
            <thead>
              <tr>
                <th>Hit #</th>
                <th>Response Time</th>
                <th>Time</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {hitRecords.map((record) => (
                <tr key={record.id}>
                  <td>{record.id}</td>
                  <td
                    className={`response-time ${getResponseTimeColor(
                      record.responseTime
                    )}`}
                  >
                    {record.responseTime}ms
                  </td>
                  <td>{formatTime(record.timestamp)}</td>
                  <td>
                    <span
                      className={`rating ${getResponseTimeColor(
                        record.responseTime
                      )}`}
                    >
                      {record.responseTime < 300
                        ? "🏆"
                        : record.responseTime < 500
                        ? "⭐"
                        : record.responseTime < 800
                        ? "👍"
                        : "⏰"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ScoreTable;
