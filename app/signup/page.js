import Link from "next/link";

export default function Signup() {
    return (
        <div className="authContainer">
            <div className="authPanel">
                <h2>Build with Better Data</h2>
                <p>
                    Create your DataGrid account to start exploring product intelligence, real-time pricing, and developer-ready APIs built for modern businesses.
                </p>
            </div>
            <div className="authCard">
                <h1>Get Started</h1>
                <p>Join thousands of developers using DataGrid for market intelligence.</p>
                <form className="authForm">
                    <div className="formGroup">
                        <label htmlFor="fullname">Full Name</label>
                        <input
                            type="text"
                            id="fullname"
                            name="fullname"
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div className="formGroup">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div className="formGroup">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button type="submit">Create Account</button>
                </form>
                <div className="authLink">
                    Already have an account? <Link href="/login">Sign in here</Link>
                </div>
            </div>
        </div>
    );
}
