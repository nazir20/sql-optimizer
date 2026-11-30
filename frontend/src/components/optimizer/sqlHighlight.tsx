import type { ReactNode } from "react";

const SQL_KEYWORDS = new Set([
    "SELECT",
    "FROM",
    "WHERE",
    "JOIN",
    "INNER",
    "LEFT",
    "RIGHT",
    "OUTER",
    "ON",
    "AND",
    "OR",
    "NOT",
    "IN",
    "EXISTS",
    "ORDER",
    "BY",
    "GROUP",
    "HAVING",
    "LIMIT",
    "OFFSET",
    "AS",
    "DISTINCT",
    "INSERT",
    "INTO",
    "VALUES",
    "UPDATE",
    "SET",
    "DELETE",
    "CREATE",
    "INDEX",
    "TABLE",
    "ALTER",
    "DROP",
    "UNION",
    "ALL",
    "CASE",
    "WHEN",
    "THEN",
    "ELSE",
    "END",
    "NULL",
    "IS",
    "ASC",
    "DESC",
    "BETWEEN",
    "LIKE",
    "WITH",
]);

export function highlightSql(sql: string): ReactNode[] {
    const tokens =
        /(--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:[^"]|"")*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

    const result: ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = tokens.exec(sql)) !== null) {
        if (match.index > lastIndex) {
            result.push(sql.slice(lastIndex, match.index));
        }

        const token = match[0];
        let className = "";

        if (token.startsWith("--") || token.startsWith("/*")) {
            className = "c";
        } else if (token.startsWith("'") || token.startsWith('"')) {
            className = "s";
        } else if (/^\d/.test(token)) {
            className = "n";
        } else if (SQL_KEYWORDS.has(token.toUpperCase())) {
            className = "k";
        }

        result.push(
            className ? (
                <span className={className} key={match.index}>
          {token}
        </span>
            ) : (
                token
            ),
        );

        lastIndex = tokens.lastIndex;
    }

    if (lastIndex < sql.length) {
        result.push(sql.slice(lastIndex));
    }

    return result;
}