import Link from "next/link";

export default function Login() {
    return (
        <div className="authContainer">
            <div className="authPanel">
                <h2>Welcome Back</h2>
                <p>
                    Log in to access your dashboard, monitor usage, explore endpoints, and manage your product data workflow with DataGrid.
                </p>
            </div>
            <div className="authCard">
                <h1>Sign In</h1>
                <p>Access your DataGrid account and start working with real-time product data.</p>
                <form className="authForm">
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
                    <button type="submit">Sign In</button>
                </form>
                <div className="authLink">
                    Don't have an account? <Link href="/signup">Create one now</Link>
                </div>
            </div>
        </div>
    );
}
