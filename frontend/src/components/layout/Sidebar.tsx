import { BookOpen, Code2 } from "lucide-react";

function Sidebar() {
    return (
        <aside className="side">
            <div className="brand">
                <span className="logo">Q</span>
                <b>QueryPilot</b>
            </div>

            <nav>
                <button type="button" className="nav on">
                    <Code2 size={17} />
                    SQL Optimizer
                </button>

                <button type="button" className="nav" disabled>
                    <BookOpen size={17} />
                    Learn SQL
                    <i className="soon">Soon</i>
                </button>
            </nav>
        </aside>
    );
}

export default Sidebar;
