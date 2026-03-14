import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="navbar fadeIn">
            <div className="logo fadeInScale fadeDelay1">DataGrid</div>

            <div className="navLinks fadeInUp fadeDelay2">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/services">Services</Link>
                <Link href="/pricing">Pricing</Link>
                <Link href="/doc">Docs</Link>
            </div>

            <div className="authButtons fadeInUp fadeDelay3">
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