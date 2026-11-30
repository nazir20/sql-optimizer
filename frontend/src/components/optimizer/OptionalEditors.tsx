import SqlEditor from "./SqlEditor";

export type EditorTab = "schema" | "plan";

interface OptionalEditorsProps {
    activeTab: EditorTab;
    onTabChange: (tab: EditorTab) => void;
    schema: string;
    executionPlan: string;
    onSchemaChange: (value: string) => void;
    onExecutionPlanChange: (value: string) => void;
}

function OptionalEditors({
                             activeTab,
                             onTabChange,
                             schema,
                             executionPlan,
                             onSchemaChange,
                             onExecutionPlanChange,
                         }: OptionalEditorsProps) {
    return (
        <section>
            <div className="tabs" role="tablist">
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "schema"}
                    className="tab"
                    onClick={() => onTabChange("schema")}
                >
                    Schema (optional)
                </button>

                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "plan"}
                    className="tab"
                    onClick={() => onTabChange("plan")}
                >
                    Execution plan (optional)
                </button>
            </div>

            {activeTab === "schema" ? (
                <SqlEditor
                    value={schema}
                    onChange={onSchemaChange}
                    height="130px"
                    label="Database schema"
                    placeholder="Paste your database schema here..."
                />
            ) : (
                <SqlEditor
                    value={executionPlan}
                    onChange={onExecutionPlanChange}
                    height="130px"
                    label="Execution plan"
                    placeholder="Paste your execution plan here..."
                />
            )}
        </section>
    );
}

export default OptionalEditors;
