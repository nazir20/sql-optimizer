import axios from "axios";
import { useEffect, useState } from "react";
import {
    Check,
    Code2,
    Database,
    LoaderCircle,
    Moon,
    RotateCcw,
    ShieldCheck,
    Sparkles,
    Sun,
    Zap,
} from "lucide-react";

import DatabaseSelector from "../components/optimizer/DatabaseSelector";
import SqlEditor from "../components/optimizer/SqlEditor";
import OptionalEditors, {
    type EditorTab,
} from "../components/optimizer/OptionalEditors";
import OptimizationResults from "../components/optimizer/OptimizationResults";

import { optimizeQuery } from "../api/optimizerApi";

import type {
    DatabaseType,
    OptimizationResponse,
} from "../types/optimizer";

const DEFAULT_QUERY = `SELECT *
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE YEAR(o.created_at) = 2025
  AND o.id IN (
    SELECT order_id FROM order_items WHERE product_id = 42
  )
ORDER BY o.created_at DESC;`;

function OptimizerPage() {
    const [databaseType, setDatabaseType] =
        useState<DatabaseType>("POSTGRESQL");

    const [query, setQuery] = useState(DEFAULT_QUERY);
    const [schema, setSchema] = useState("");
    const [executionPlan, setExecutionPlan] = useState("");

    const [activeTab, setActiveTab] = useState<EditorTab>("schema");

    const [result, setResult] =
        useState<OptimizationResponse | null>(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [isDarkMode, setIsDarkMode] = useState(
        () => localStorage.getItem("querypilot-theme") !== "light",
    );

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDarkMode);

        localStorage.setItem(
            "querypilot-theme",
            isDarkMode ? "dark" : "light",
        );
    }, [isDarkMode]);

    const handleOptimize = async () => {
        if (!query.trim()) {
            setError("Enter a SQL query first, then select Optimize query.");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const response = await optimizeQuery({
                query,
                databaseType,
                ...(schema.trim() ? { schema } : {}),
                ...(executionPlan.trim() ? { executionPlan } : {}),
            });

            setResult(response);
        } catch (err) {
            if (axios.isAxiosError<{ message?: string }>(err)) {
                const responseMessage = err.response?.data?.message;

                setError(
                    typeof responseMessage === "string"
                        ? responseMessage
                        : err.response?.status === 503
                            ? "The AI optimization service is currently unavailable. Please try again later."
                            : "Something went wrong while optimizing your query.",
                );
            } else {
                setError("An unexpected error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setQuery(DEFAULT_QUERY);
        setSchema("");
        setExecutionPlan("");
        setDatabaseType("POSTGRESQL");
        setActiveTab("schema");
        setResult(null);
        setError("");
    };

    return (
        <div className="page">
            {/* Page heading */}
            <header className="hd">
                <div>
                    <h1>SQL Optimizer</h1>
                    <p>
                        Paste a query and get a faster version, plus the
                        reasons behind every change.
                    </p>
                </div>

                <div className="hr">
                    <button
                        type="button"
                        className="ib"
                        onClick={() => setIsDarkMode((previous) => !previous)}
                        aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                        title={isDarkMode ? "Light mode" : "Dark mode"}
                    >
                        {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    <span className="pill">
                        <i />
                        Ready to optimize
                    </span>
                </div>
            </header>

            {/* Safety information */}
            <div className="note">
                <ShieldCheck size={20} />
                <div>
                    <b>Your query is analyzed, never executed</b>
                    <span>
                        Review any generated SQL before you run it on your database.
                    </span>
                </div>
            </div>

            {/* Database selector */}
            <section className="card cfg">
                <span>
                    <Database size={16} />
                    Database engine
                </span>
                <DatabaseSelector value={databaseType} onChange={setDatabaseType} />
            </section>

            {/* Main workspace */}
            <div className="grid">
                {/* Query editor */}
                <section className="card">
                    <div className="ch">
                        <div className="ico">
                            <Code2 size={17} />
                        </div>
                        <div>
                            <h2>Query editor</h2>
                            <p>Write or paste your SQL</p>
                        </div>
                        <span className="tag">SQL</span>
                    </div>

                    <div className="cb">
                        <SqlEditor
                            value={query}
                            onChange={setQuery}
                            height="300px"
                            label="SQL query"
                        />

                        <OptionalEditors
                            activeTab={activeTab}
                            onTabChange={setActiveTab}
                            schema={schema}
                            executionPlan={executionPlan}
                            onSchemaChange={setSchema}
                            onExecutionPlanChange={setExecutionPlan}
                        />

                        <div className="act">
                            <button
                                type="button"
                                className="ghost"
                                onClick={handleReset}
                                disabled={loading}
                            >
                                <RotateCcw size={15} />
                                Reset example
                            </button>

                            <button
                                type="button"
                                className="btn"
                                onClick={handleOptimize}
                                disabled={loading || !query.trim()}
                            >
                                {loading ? (
                                    <>
                                        <LoaderCircle size={16} className="spin" />
                                        Analyzing query…
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={16} />
                                        Optimize query
                                    </>
                                )}
                            </button>
                        </div>

                        {error && (
                            <div role="alert" className="err">
                                {error}
                            </div>
                        )}
                    </div>
                </section>

                {/* Results panel */}
                <section className="cq" aria-live="polite">
                    {result ? (
                        <OptimizationResults
                            originalQuery={query}
                            databaseType={databaseType}
                            result={result}
                        />
                    ) : loading ? (
                        <div className="card empty">
                            <div className="orb">
                                <LoaderCircle size={32} className="spin" />
                            </div>
                            <h3>Analyzing your query</h3>
                            <p>This usually takes a few seconds.</p>
                        </div>
                    ) : (
                        <div className="card empty">
                            <div className="orb">
                                <Sparkles size={32} strokeWidth={1.6} />
                            </div>
                            <h3>Your results will appear here</h3>
                            <p>
                                Run an optimization to get a rewritten query, the
                                issues behind it, and index ideas.
                            </p>

                            <ul className="feat">
                                <li>
                                    <Code2 size={16} />
                                    <b>Spot slow patterns</b>
                                    Find what holds the query back
                                </li>
                                <li>
                                    <Check size={16} />
                                    <b>Get a better query</b>
                                    See every change side by side
                                </li>
                                <li>
                                    <Zap size={16} />
                                    <b>Add the right indexes</b>
                                    With the trade-offs spelled out
                                </li>
                            </ul>
                        </div>
                    )}
                </section>
            </div>

            {/* Footer */}
            <footer>
                <span>QueryPilot · AI-powered SQL optimization</span>
                <span>Review generated suggestions before deploying.</span>
            </footer>
        </div>
    );
}

export default OptimizerPage;
