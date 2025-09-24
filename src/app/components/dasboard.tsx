"use client";
import React, { useState, useEffect } from "react";
import styles from "../dashboard/styles/dashboard.module.css";

interface ThreatData {
  id: number;
  type: string;
  severity: "low" | "medium" | "high" | "critical";
  timestamp: string;
  source: string;
  status: "detected" | "blocked" | "investigating";
}

interface SystemStats {
  overallReported: number;
  overallUnfixed: number;
  overallFixed: number;
  riskLevel: "low" | "medium" | "high" | "critical";
  responseTime: number; // in milliseconds
  uptime: number; // percentage
}

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"week" | "month" | "year">("week");
  const [threats, setThreats] = useState<ThreatData[]>([]);
  const [stats, setStats] = useState<SystemStats>({
    overallReported: 154,
    overallUnfixed: 51,
    overallFixed: 103,
    riskLevel: "critical",
    responseTime: 42,
    uptime: 99.7,
  });

  // Simulate real-time threat data updates
  useEffect(() => {
    const mockThreats: ThreatData[] = [
      {
        id: 1,
        type: "DDoS",
        severity: "critical",
        timestamp: "2025-09-25T14:30:00Z",
        source: "192.168.1.100",
        status: "blocked",
      },
      {
        id: 2,
        type: "Malware",
        severity: "high",
        timestamp: "2025-09-25T14:25:00Z",
        source: "10.0.0.45",
        status: "investigating",
      },
      {
        id: 3,
        type: "Phishing",
        severity: "medium",
        timestamp: "2025-09-25T14:20:00Z",
        source: "172.16.0.23",
        status: "detected",
      },
      {
        id: 4,
        type: "Botnet",
        severity: "high",
        timestamp: "2025-09-25T14:15:00Z",
        source: "203.0.113.5",
        status: "blocked",
      },
    ];
    setThreats(mockThreats);

    // Simulate real-time updates every 5 seconds
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        overallReported: prev.overallReported + Math.floor(Math.random() * 3),
        responseTime: Math.floor(Math.random() * 20) + 30, // 30-50ms
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: string): string => {
    switch (severity) {
      case "critical":
        return "#ff4444";
      case "high":
        return "#ff8800";
      case "medium":
        return "#ffaa00";
      case "low":
        return "#4CAF50";
      default:
        return "#666";
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "blocked":
        return "#4CAF50";
      case "investigating":
        return "#ff8800";
      case "detected":
        return "#2196F3";
      default:
        return "#666";
    }
  };

  return (
    <div className={styles.dashboard}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>⚡</div>
        </div>

        <nav className={styles.navigation}>
          <div className={`${styles.navItem} ${styles.active}`}>
            <span className={styles.navIcon}>📊</span>
            Dashboard
          </div>
          <div className={styles.navItem}>
            <span className={styles.navIcon}>🛡️</span>
            Threats
          </div>
          <div className={styles.navItem}>
            <span className={styles.navIcon}>🏢</span>
            Assets
          </div>
          <div className={styles.navItem}>
            <span className={styles.navIcon}>⚠️</span>
            Vulnerabilities
          </div>
          <div className={styles.navItem}>
            <span className={styles.navIcon}>📈</span>
            Reports
          </div>
          <div className={styles.navItem}>
            <span className={styles.navIcon}>⚙️</span>
            Settings
          </div>
        </nav>

        <div className={styles.riskIndicator}>
          <div className={styles.riskLevel}>RISK LEVEL</div>
          <div className={`${styles.riskStatus} ${styles.critical}`}>
            Critical
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}></div>
            <span>Security Operations Center</span>
          </div>
        </div>

        {/* Time Period Selector */}
        <div className={styles.timePeriod}>
          {(["week", "month", "year"] as const).map((period) => (
            <button
              key={period}
              className={`${styles.periodButton} ${
                activeTab === period ? styles.active : ""
              }`}
              onClick={() => setActiveTab(period)}
            >
              {period.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>🎯</div>
            <div className={styles.statContent}>
              <div className={styles.statLabel}>OVERALL REPORTED</div>
              <div className={styles.statValue}>{stats.overallReported}</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>🚨</div>
            <div className={styles.statContent}>
              <div className={styles.statLabel}>OVERALL UNFIXED</div>
              <div className={styles.statValue}>{stats.overallUnfixed}</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>✅</div>
            <div className={styles.statContent}>
              <div className={styles.statLabel}>OVERALL FIXED</div>
              <div className={styles.statValue}>{stats.overallFixed}</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>⚡</div>
            <div className={styles.statContent}>
              <div className={styles.statLabel}>RESPONSE TIME</div>
              <div className={styles.statValue}>{stats.responseTime}ms</div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className={styles.dashboardGrid}>
          {/* Threat Timeline Chart */}
          <div className={styles.chartContainer}>
            <h3>Threat Detection Timeline</h3>
            <div className={styles.threatChart}>
              <div className={styles.chartArea}>
                {/* Simulated chart waves */}
                <svg width="100%" height="200" viewBox="0 0 800 200">
                  <path
                    d="M0,100 Q100,50 200,80 T400,60 T600,90 T800,70"
                    stroke="#4CAF50"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M0,120 Q100,80 200,100 T400,85 T600,110 T800,95"
                    stroke="#2196F3"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M0,140 Q100,110 200,130 T400,115 T600,135 T800,120"
                    stroke="#ff8800"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M0,160 Q100,140 200,150 T400,145 T600,155 T800,145"
                    stroke="#ff4444"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Live Threats */}
          <div className={styles.threatsPanel}>
            <h3>Live Threat Detection</h3>
            <div className={styles.threatsList}>
              {threats.map((threat) => (
                <div key={threat.id} className={styles.threatItem}>
                  <div className={styles.threatInfo}>
                    <div className={styles.threatType}>{threat.type}</div>
                    <div className={styles.threatSource}>{threat.source}</div>
                    <div className={styles.threatTime}>
                      {new Date(threat.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                  <div className={styles.threatStatus}>
                    <span
                      className={styles.severityBadge}
                      style={{
                        backgroundColor: getSeverityColor(threat.severity),
                      }}
                    >
                      {threat.severity}
                    </span>
                    <span
                      className={styles.statusBadge}
                      style={{ backgroundColor: getStatusColor(threat.status) }}
                    >
                      {threat.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Model Performance */}
          <div className={styles.performancePanel}>
            <h3>AI Detection Performance</h3>
            <div className={styles.performanceStats}>
              <div className={styles.performanceItem}>
                <div className={styles.performanceLabel}>Accuracy</div>
                <div className={styles.performanceValue}>96.8%</div>
                <div className={styles.performanceBar}>
                  <div
                    className={styles.performanceProgress}
                    style={{ width: "96.8%" }}
                  ></div>
                </div>
              </div>
              <div className={styles.performanceItem}>
                <div className={styles.performanceLabel}>False Positives</div>
                <div className={styles.performanceValue}>2.1%</div>
                <div className={styles.performanceBar}>
                  <div
                    className={styles.performanceProgress}
                    style={{ width: "2.1%", backgroundColor: "#ff8800" }}
                  ></div>
                </div>
              </div>
              <div className={styles.performanceItem}>
                <div className={styles.performanceLabel}>Detection Rate</div>
                <div className={styles.performanceValue}>98.5%</div>
                <div className={styles.performanceBar}>
                  <div
                    className={styles.performanceProgress}
                    style={{ width: "98.5%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Blockchain Status */}
          <div className={styles.blockchainPanel}>
            <h3>Blockchain Integrity</h3>
            <div className={styles.blockchainStats}>
              <div className={styles.blockchainItem}>
                <span className={styles.blockchainLabel}>Latest Block:</span>
                <span className={styles.blockchainValue}>#123,456</span>
              </div>
              <div className={styles.blockchainItem}>
                <span className={styles.blockchainLabel}>Log Entries:</span>
                <span className={styles.blockchainValue}>45,892</span>
              </div>
              <div className={styles.blockchainItem}>
                <span className={styles.blockchainLabel}>Integrity:</span>
                <span
                  className={styles.blockchainValue}
                  style={{ color: "#4CAF50" }}
                >
                  100%
                </span>
              </div>
              <div className={styles.blockchainItem}>
                <span className={styles.blockchainLabel}>Last Hash:</span>
                <span className={styles.blockchainValue}>7c5f...ff2a</span>
              </div>
            </div>
          </div>

          {/* System Health */}
          <div className={styles.healthPanel}>
            <h3>System Health</h3>
            <div className={styles.healthMetrics}>
              <div className={styles.healthItem}>
                <div className={styles.healthCircle}>
                  <div className={styles.healthPercentage}>{stats.uptime}%</div>
                  <div className={styles.healthLabel}>Uptime</div>
                </div>
              </div>
              <div className={styles.healthDetails}>
                <div className={styles.healthDetail}>
                  <span>CPU Usage:</span>
                  <span>23%</span>
                </div>
                <div className={styles.healthDetail}>
                  <span>Memory:</span>
                  <span>67%</span>
                </div>
                <div className={styles.healthDetail}>
                  <span>Network:</span>
                  <span>12 Gbps</span>
                </div>
                <div className={styles.healthDetail}>
                  <span>Events/sec:</span>
                  <span>1,247</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className={styles.actionsPanel}>
            <h3>Quick Actions</h3>
            <div className={styles.actionButtons}>
              <button className={styles.actionButton}>🔄 Retrain Model</button>
              <button className={styles.actionButton}>
                📊 Generate Report
              </button>
              <button className={styles.actionButton}>🧪 Run Simulation</button>
              <button className={styles.actionButton}>🔍 Deep Scan</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
