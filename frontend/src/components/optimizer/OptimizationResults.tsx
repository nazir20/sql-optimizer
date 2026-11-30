import { Check, Copy, TriangleAlert } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import type {
    DatabaseType,
    OptimizationResponse,
    SqlIssue,
} from "../../types/optimizer";
import { highlightSql } from "./sqlHighlight";

interface OptimizationResultsProps {
    originalQuery: string;
    databaseType: DatabaseType;
    result: OptimizationResponse;
}

type DiffType = "same" | "removed" | "added" | "empty";

interface DiffRow {
    left: string;
    right: string;
    leftType: DiffType;
    rightType: DiffType;
}

const databaseLabels: Record<DatabaseType, string> = {
    POSTGRESQL: "PostgreSQL",
    MYSQL: "MySQL",
    MARIADB: "MariaDB",
    SQL_SERVER: "SQL Server",
    ORACLE: "Oracle",
    SQLITE: "SQLite",
};

const lineClass: Record<DiffType, string> = {
    same: "",
    removed: "del",
    added: "add",
    empty: "pad",
};

const severityColor: Record<SqlIssue["severity"], string> = {
    HIGH: "--del",
    MEDIUM: "--warn",
    LOW: "--sky",
};

const colorVar = (name: string) =>
    ({ "--c": `var(${name})` }) as CSSProperties;

function createDiff(original: string, optimized: string): DiffRow[] {
    const left = original.split("\n");
    const right = optimized.split("\n");

    const dp = Array.from({ length: left.length + 1 }, () =>
        Array<number>(right.length + 1).fill(0),
    );

    for (let i = left.length - 1; i >= 0; i--) {
        for (let j = right.length - 1; j >= 0; j--) {
            dp[i][j] =
                left[i] === right[j]
                    ? dp[i + 1][j + 1] + 1
                    : Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
    }

    const diff: DiffRow[] = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] === right[j]) {
            diff.push({ left: left[i], right: right[j], leftType: "same", rightType: "same" });
            i++;
            j++;
        } else if (dp[i + 1][j] >= dp[i][j + 1]) {
            diff.push({ left: left[i], right: "", leftType: "removed", rightType: "empty" });
            i++;
        } else {
            diff.push({ left: "", right: right[j], leftType: "empty", rightType: "added" });
            j++;
        }
    }

    while (i < left.length) {
        diff.push({ left: left[i++], right: "", leftType: "removed", rightType: "empty" });
    }

    while (j < right.length) {
        diff.push({ left: "", right: right[j++], leftType: "empty", rightType: "added" });
    }

    return diff;
}

function CopyButton({ value }: { value: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <button type="button" onClick={handleCopy} className="cp">
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Copied" : "Copy"}
        </button>
    );
}

function DiffLines({ rows, side }: { rows: DiffRow[]; side: "left" | "right" }) {
    return (
        <div className="code">
            {rows.map((row, index) => {
                const value = side === "left" ? row.left : row.right;
                const type = side === "left" ? row.leftType : row.rightType;

                return (
                    <div key={index} className={`ln ${lineClass[type]}`}>
                        {value ? highlightSql(value) : "\u00a0"}
                    </div>
                );
            })}
        </div>
    );
}

function Section({
                     title,
                     count,
                     children,
                 }: {
    title: string;
    count?: number;
    children: ReactNode;
}) {
    return (
        <section className="sec">
            <h2>
                {title}
                {count !== undefined && <em>{count}</em>}
            </h2>
            {children}
        </section>
    );
}

function OptimizationResults({
                                 originalQuery,
                                 databaseType,
                                 result,
                             }: OptimizationResultsProps) {
    const diff = createDiff(originalQuery, result.optimizedQuery);

    return (
        <div className="res">
            {/* Summary chips */}
            <div className="stats">
                <span className="st">
                    <b>{databaseLabels[databaseType]}</b>
                </span>
                <span className="st" style={colorVar("--del")}>
                    <i />
                    <b>{result.issues.length}</b> issues
                </span>
                <span className="st" style={colorVar("--a1")}>
                    <i />
                    <b>{result.indexSuggestions.length}</b> index suggestions
                </span>
                <span className="st" style={colorVar("--warn")}>
                    <i />
                    <b>{result.warnings.length}</b> warnings
                </span>
            </div>

            {/* Comparison */}
            <Section title="Query comparison">
                <div className="cmp">
                    <div className="pn">
                        <div className="ph">
                            Original query
                            <CopyButton value={originalQuery} />
                        </div>
                        <DiffLines rows={diff} side="left" />
                    </div>

                    <div className="pn new">
                        <div className="ph">
                            Optimized query
                            <CopyButton value={result.optimizedQuery} />
                        </div>
                        <DiffLines rows={diff} side="right" />
                    </div>
                </div>
            </Section>

            <Section title="Summary">
                <p className="sum">{result.summary}</p>
            </Section>

            {result.issues.length > 0 && (
                <Section title="Detected issues" count={result.issues.length}>
                    <div className="list">
                        {result.issues.map((issue, index) => (
                            <div
                                key={`${issue.title}-${index}`}
                                className="is rail"
                                style={colorVar(severityColor[issue.severity])}
                            >
                                <div className="badges">
                                    <span className="bd">
                                        {issue.severity.charAt(0) + issue.severity.slice(1).toLowerCase()} severity
                                    </span>
                                    <span
                                        className="bd"
                                        style={colorVar(issue.confidence === "CONFIRMED" ? "--add" : "--muted")}
                                    >
                                        {issue.confidence === "CONFIRMED" ? "Confirmed" : "Possible"}
                                    </span>
                                </div>
                                <h3>{issue.title}</h3>
                                <p>{issue.description}</p>
                            </div>
                        ))}
                    </div>
                </Section>
            )}

            {result.explanations.length > 0 && (
                <Section title="Explanation">
                    <ul className="ex">
                        {result.explanations.map((explanation, index) => (
                            <li key={index}>{explanation}</li>
                        ))}
                    </ul>
                </Section>
            )}

            {result.indexSuggestions.length > 0 && (
                <Section title="Index recommendations" count={result.indexSuggestions.length}>
                    <div className="list">
                        {result.indexSuggestions.map((suggestion, index) => (
                            <div key={`${suggestion.table}-${index}`} className="is">
                                <div className="ixh">
                                    <div>
                                        <h3>{suggestion.table}</h3>
                                        <span>Columns: {suggestion.columns.join(", ")}</span>
                                    </div>
                                    <CopyButton value={suggestion.createIndex} />
                                </div>

                                <pre>{highlightSql(suggestion.createIndex)}</pre>

                                <p><b>Reason:</b> {suggestion.reason}</p>
                                <p><b>Trade-off:</b> {suggestion.tradeOff}</p>
                            </div>
                        ))}
                    </div>
                </Section>
            )}

            {result.warnings.length > 0 && (
                <Section title="Compatibility warnings" count={result.warnings.length}>
                    <div className="list">
                        {result.warnings.map((warning, index) => (
                            <div key={index} className="wn">
                                <TriangleAlert size={16} />
                                <span>{warning}</span>
                            </div>
                        ))}
                    </div>
                </Section>
            )}

            <p className="fine">
                Performance gains are not measured. Test on your own data before
                deploying. QueryPilot never executes generated SQL.
            </p>
        </div>
    );
}

export default OptimizationResults;
