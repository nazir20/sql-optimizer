import type { DatabaseType } from "../../types/optimizer";

interface DatabaseSelectorProps {
    value: DatabaseType;
    onChange: (value: DatabaseType) => void;
}

const databases: { label: string; value: DatabaseType }[] = [
    { label: "PostgreSQL", value: "POSTGRESQL" },
    { label: "MySQL", value: "MYSQL" },
    { label: "MariaDB", value: "MARIADB" },
    { label: "SQL Server", value: "SQL_SERVER" },
    { label: "Oracle", value: "ORACLE" },
    { label: "SQLite", value: "SQLITE" },
];

function DatabaseSelector({ value, onChange }: DatabaseSelectorProps) {
    return (
        <div className="chips" role="radiogroup" aria-label="Database engine">
            {databases.map((database) => (
                <button
                    key={database.value}
                    type="button"
                    role="radio"
                    aria-checked={value === database.value}
                    className="chip"
                    onClick={() => onChange(database.value)}
                >
                    {database.label}
                </button>
            ))}
        </div>
    );
}

export default DatabaseSelector;
