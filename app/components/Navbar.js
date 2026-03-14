import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="navbar">
            <Link href="/" className="logo">
                DataGrid
            </Link>

            <div className="navLinks">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/services">Services</Link>
                <Link href="/pricing">Pricing</Link>
                <Link href="/doc">Docs</Link>
            </div>

            <div className="authButtons">
                <Link href="/login">
                    <button className="loginButton">Login</button>
                </Link>
                <Link href="/signup">
                    <button className="signupButton">Sign Up</button>
                </Link>
            </div>
        </nav>
    );
}