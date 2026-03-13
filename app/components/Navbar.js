import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">DataGrid</div>

            <div className="navLinks">
                <Link href="/">Home</Link>
                <Link href="/doc">Docs</Link>
            </div>

            <button className="ctaButton">Get API Key</button>
        </nav>
    );
}