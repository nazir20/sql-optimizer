import { useRef, type UIEvent } from "react";
import { highlightSql } from "./sqlHighlight";

interface SqlEditorProps {
    value: string;
    onChange: (value: string) => void;
    height?: string;
    placeholder?: string;
    label?: string;
}

function SqlEditor({
                       value,
                       onChange,
                       height = "240px",
                       placeholder = "Write your SQL query here...",
                       label = "SQL editor",
                   }: SqlEditorProps) {
    const highlightedRef = useRef<HTMLPreElement>(null);

    const handleScroll = (event: UIEvent<HTMLTextAreaElement>) => {
        if (highlightedRef.current) {
            highlightedRef.current.scrollTop = event.currentTarget.scrollTop;
            highlightedRef.current.scrollLeft = event.currentTarget.scrollLeft;
        }
    };

    return (
        <div className="ed">
            <pre ref={highlightedRef} aria-hidden="true">
                {highlightSql(value || " ")}
                {"\n"}
            </pre>

            <textarea
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onScroll={handleScroll}
                placeholder={placeholder}
                aria-label={label}
                wrap="off"
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                style={{ height }}
            />
        </div>
    );
}

export default SqlEditor;
