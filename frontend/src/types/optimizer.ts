export type DatabaseType =
    | "POSTGRESQL"
    | "MYSQL"
    | "MARIADB"
    | "SQL_SERVER"
    | "ORACLE"
    | "SQLITE";

export interface OptimizationRequest {
    query: string;
    databaseType: DatabaseType;
    schema?: string;
    executionPlan?: string;
}

export interface SqlIssue {
    severity: "LOW" | "MEDIUM" | "HIGH";
    title: string;
    description: string;
    confidence: "CONFIRMED" | "POSSIBLE";
}

export interface IndexSuggestion {
    table: string;
    columns: string[];
    createIndex: string;
    reason: string;
    tradeOff: string;
}

export interface OptimizationResponse {
    optimizedQuery: string;
    summary: string;
    issues: SqlIssue[];
    explanations: string[];
    indexSuggestions: IndexSuggestion[];
    warnings: string[];
}