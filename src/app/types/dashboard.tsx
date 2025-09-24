// types/dashboard.ts

export interface ThreatData {
  id: number;
  type:
    | "DDoS"
    | "Malware"
    | "Phishing"
    | "Botnet"
    | "Ransomware"
    | "Zero-day"
    | "Polymorphic";
  severity: "low" | "medium" | "high" | "critical";
  timestamp: string;
  source: string;
  destination?: string;
  status: "detected" | "blocked" | "investigating" | "resolved";
  aiConfidence?: number; // AI detection confidence score
  responseTime?: number; // Response time in milliseconds
  actionsTaken?: string[];
}

export interface SystemStats {
  overallReported: number;
  overallUnfixed: number;
  overallFixed: number;
  riskLevel: "low" | "medium" | "high" | "critical";
  responseTime: number; // in milliseconds
  uptime: number; // percentage
  eventsPerSecond: number;
  falsePositiveRate: number;
}

export interface AIModelPerformance {
  accuracy: number;
  falsePositiveRate: number;
  detectionRate: number;
  modelVersion: string;
  lastTraining: string;
  confidenceThreshold: number;
}

export interface BlockchainStatus {
  latestBlock: number;
  logEntries: number;
  integrity: number; // percentage
  lastHash: string;
  networkStatus: "healthy" | "syncing" | "error";
  transactionsPerSecond: number;
}

export interface SystemHealth {
  uptime: number;
  cpuUsage: number;
  memoryUsage: number;
  networkThroughput: string;
  eventsProcessed: number;
  diskUsage: number;
  temperature?: number;
}

export interface ComplianceStatus {
  gdprCompliant: boolean;
  hipaaCompliant: boolean;
  popiaCompliant: boolean;
  lastAudit: string;
  reportsPending: number;
  certificationsExpiring: number;
}

export interface AlertSettings {
  email: boolean;
  sms: boolean;
  webhook: boolean;
  threshold: "low" | "medium" | "high" | "critical";
  recipients: string[];
}

export interface UserRole {
  id: string;
  name: string;
  role: "admin" | "analyst" | "viewer" | "compliance_officer";
  permissions: string[];
  lastLogin: string;
}

export interface NetworkAsset {
  id: string;
  name: string;
  type: "server" | "workstation" | "iot" | "network_device";
  ipAddress: string;
  status: "online" | "offline" | "compromised" | "isolated";
  lastSeen: string;
  riskScore: number;
  vulnerabilities: number;
}

export interface DetectionEvent {
  id: string;
  timestamp: string;
  eventType: string;
  severity: "low" | "medium" | "high" | "critical";
  source: string;
  destination?: string;
  protocol?: string;
  payload?: any;
  aiScore: number;
  blockchainTxId?: string;
  mitigationActions: string[];
}

export interface DashboardConfig {
  refreshInterval: number; // in seconds
  maxEventsDisplay: number;
  alertThresholds: {
    responseTime: number;
    falsePositives: number;
    cpuUsage: number;
    memoryUsage: number;
  };
  displayPreferences: {
    showRealTimeChart: boolean;
    showThreatMap: boolean;
    showPerformanceMetrics: boolean;
    darkMode: boolean;
  };
}

export interface APIResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
  requestId: string;
}

export interface WebSocketMessage {
  type: "threat_detected" | "system_alert" | "status_update" | "model_update";
  payload: any;
  timestamp: string;
  priority: "low" | "medium" | "high" | "critical";
}

export interface ChartDataPoint {
  timestamp: string;
  threats: number;
  blocked: number;
  investigating: number;
  resolved: number;
}

export interface GeolocationData {
  country: string;
  city: string;
  latitude: number;
  longitude: number;
  threatCount: number;
  severity: "low" | "medium" | "high" | "critical";
}

export type TimePeriod = "hour" | "day" | "week" | "month" | "year";

export type SortOrder = "asc" | "desc";

export interface FilterOptions {
  severity?: ("low" | "medium" | "high" | "critical")[];
  status?: ("detected" | "blocked" | "investigating" | "resolved")[];
  threatType?: string[];
  timeRange?: {
    start: string;
    end: string;
  };
  sourceIp?: string;
  destinationIp?: string;
}
