// utils/api.ts

import {
  ThreatData,
  SystemStats,
  AIModelPerformance,
  BlockchainStatus,
  SystemHealth,
  DetectionEvent,
  APIResponse,
  FilterOptions,
} from "../types/dashboard";

// API Base Configuration
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const WS_BASE_URL = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8000/ws";

// Generic API call function
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<APIResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultHeaders = {
    "Content-Type": "application/json",
    // Add authentication headers here
    // 'Authorization': `Bearer ${getAuthToken()}`,
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(
        `API call failed: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`API Error for ${endpoint}:`, error);
    throw error;
  }
}

// Threat Detection APIs
export const threatAPI = {
  // Submit new event for detection
  submitEvent: async (
    eventData: Partial<DetectionEvent>
  ): Promise<APIResponse<{ event_id: number }>> => {
    return apiCall("/events", {
      method: "POST",
      body: JSON.stringify(eventData),
    });
  },

  // Run AI detection on specific event
  detectThreat: async (eventId: number): Promise<APIResponse<ThreatData>> => {
    return apiCall("/detect", {
      method: "POST",
      body: JSON.stringify({ event_id: eventId }),
    });
  },

  // Get recent detections with filtering
  getDetections: async (
    filters: FilterOptions = {}
  ): Promise<APIResponse<ThreatData[]>> => {
    const queryParams = new URLSearchParams();

    if (filters.severity) {
      filters.severity.forEach((s) => queryParams.append("severity", s));
    }
    if (filters.status) {
      filters.status.forEach((s) => queryParams.append("status", s));
    }
    if (filters.timeRange) {
      queryParams.append("since", filters.timeRange.start);
      queryParams.append("until", filters.timeRange.end);
    }

    queryParams.append("limit", "50");

    return apiCall(`/detections?${queryParams.toString()}`);
  },

  // Get real-time threat statistics
  getThreatStats: async (
    period: "hour" | "day" | "week" = "day"
  ): Promise<APIResponse<SystemStats>> => {
    return apiCall(`/stats/threats?period=${period}`);
  },
};

// Automated Response APIs
export const responseAPI = {
  // Trigger response action
  triggerAction: async (
    detectionId: number,
    actionType: string,
    params: any
  ): Promise<APIResponse<{ action_id: number }>> => {
    return apiCall("/actions", {
      method: "POST",
      body: JSON.stringify({
        detection_id: detectionId,
        action_type: actionType,
        params,
      }),
    });
  },

  // Get actions for specific detection
  getActions: async (detectionId: number): Promise<APIResponse<any[]>> => {
    return apiCall(`/actions?detection_id=${detectionId}`);
  },
};

// Blockchain APIs
export const blockchainAPI = {
  // Get blockchain anchor for entity
  getLedgerEntry: async (
    entity: string,
    id: string
  ): Promise<APIResponse<BlockchainStatus>> => {
    return apiCall(`/ledger/${entity}/${id}`);
  },

  // Verify integrity of specific record
  verifyIntegrity: async (
    txId: string
  ): Promise<APIResponse<{ verified: boolean; hash: string }>> => {
    return apiCall(`/ledger/verify/${txId}`);
  },

  // Get blockchain network status
  getBlockchainStatus: async (): Promise<APIResponse<BlockchainStatus>> => {
    return apiCall("/ledger/status");
  },
};

// Compliance and Reporting APIs
export const complianceAPI = {
  // Generate compliance report
  generateReport: async (
    type: "gdpr" | "hipaa" | "popia",
    dateRange: { from: string; to: string }
  ): Promise<APIResponse<{ report_id: number }>> => {
    return apiCall("/reports", {
      method: "POST",
      body: JSON.stringify({
        type,
        from: dateRange.from,
        to: dateRange.to,
      }),
    });
  },

  // Get report metadata
  getReport: async (reportId: number): Promise<APIResponse<any>> => {
    return apiCall(`/reports/${reportId}`);
  },

  // List available reports
  listReports: async (): Promise<APIResponse<any[]>> => {
    return apiCall("/reports");
  },
};

// System Health APIs
export const systemAPI = {
  // Get current system health
  getHealth: async (): Promise<APIResponse<SystemHealth>> => {
    return apiCall("/system/health");
  },

  // Get AI model performance
  getModelPerformance: async (): Promise<APIResponse<AIModelPerformance>> => {
    return apiCall("/model/performance");
  },

  // Trigger model retraining
  retrainModel: async (): Promise<APIResponse<{ job_id: string }>> => {
    return apiCall("/model/retrain", {
      method: "POST",
    });
  },

  // Run system simulation
  runSimulation: async (
    simulationType: string
  ): Promise<APIResponse<{ simulation_id: string }>> => {
    return apiCall("/system/simulate", {
      method: "POST",
      body: JSON.stringify({ type: simulationType }),
    });
  },
};

// User Management APIs
export const userAPI = {
  // Get current user profile
  getCurrentUser: async (): Promise<APIResponse<any>> => {
    return apiCall("/users/me");
  },

  // Create new user (admin only)
  createUser: async (
    userData: any
  ): Promise<APIResponse<{ user_id: string }>> => {
    return apiCall("/users", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  },

  // List all users
  listUsers: async (): Promise<APIResponse<any[]>> => {
    return apiCall("/users");
  },

  // Get protected endpoints
  getEndpoints: async (): Promise<APIResponse<any[]>> => {
    return apiCall("/endpoints");
  },
};

// WebSocket connection management
export class DashboardWebSocket {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 5000;

  constructor(
    private onMessage: (data: any) => void,
    private onError?: (error: Event) => void
  ) {}

  connect(): void {
    try {
      this.ws = new WebSocket(`${WS_BASE_URL}/alerts`);

      this.ws.onopen = () => {
        console.log("WebSocket connected");
        this.reconnectAttempts = 0;
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.onMessage(data);
        } catch (error) {
          console.error("Failed to parse WebSocket message:", error);
        }
      };

      this.ws.onerror = (error) => {
        console.error("WebSocket error:", error);
        if (this.onError) {
          this.onError(error);
        }
      };

      this.ws.onclose = () => {
        console.log("WebSocket disconnected");
        this.reconnect();
      };
    } catch (error) {
      console.error("Failed to connect WebSocket:", error);
      this.reconnect();
    }
  }

  private reconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(
        `Attempting to reconnect WebSocket (${this.reconnectAttempts}/${this.maxReconnectAttempts})`
      );

      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval);
    } else {
      console.error("Max WebSocket reconnection attempts reached");
    }
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  send(data: any): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    } else {
      console.error("WebSocket is not connected");
    }
  }
}

// Mock data generators for development
export const mockData = {
  generateThreatData: (): ThreatData => ({
    id: Math.floor(Math.random() * 100000),
    type: ["DDoS", "Malware", "Phishing", "Botnet", "Ransomware"][
      Math.floor(Math.random() * 5)
    ] as any,
    severity: ["low", "medium", "high", "critical"][
      Math.floor(Math.random() * 4)
    ] as any,
    timestamp: new Date().toISOString(),
    source: `${Math.floor(Math.random() * 255)}.${Math.floor(
      Math.random() * 255
    )}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    status: ["detected", "blocked", "investigating", "resolved"][
      Math.floor(Math.random() * 4)
    ] as any,
    aiConfidence: Math.random(),
    responseTime: Math.floor(Math.random() * 100) + 20,
  }),

  generateSystemStats: (): SystemStats => ({
    overallReported: Math.floor(Math.random() * 200) + 100,
    overallUnfixed: Math.floor(Math.random() * 60) + 20,
    overallFixed: Math.floor(Math.random() * 150) + 80,
    riskLevel: ["low", "medium", "high", "critical"][
      Math.floor(Math.random() * 4)
    ] as any,
    responseTime: Math.floor(Math.random() * 30) + 25,
    uptime: 99 + Math.random(),
    eventsPerSecond: Math.floor(Math.random() * 2000) + 500,
    falsePositiveRate: Math.random() * 5,
  }),
};

// Utility functions
export const formatTimestamp = (timestamp: string): string => {
  return new Date(timestamp).toLocaleString();
};

export const getSeverityColor = (severity: string): string => {
  const colors = {
    low: "#4CAF50",
    medium: "#ffaa00",
    high: "#ff8800",
    critical: "#ff4444",
  };
  return colors[severity as keyof typeof colors] || "#666";
};

export const getStatusColor = (status: string): string => {
  const colors = {
    detected: "#2196F3",
    blocked: "#4CAF50",
    investigating: "#ff8800",
    resolved: "#9C27B0",
  };
  return colors[status as keyof typeof colors] || "#666";
};
