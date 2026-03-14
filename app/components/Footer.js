import Link from "next/link";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footerContent">
                <div className="footerSection">
                    <h4>Product</h4>
                    <Link href="/pricing">Pricing</Link>
                    <Link href="/doc">Documentation</Link>
                    <Link href="/services">Services</Link>
                </div>
                <div className="footerSection">
                    <h4>Company</h4>
                    <Link href="/about">About</Link>
                    <Link href="/services">Services</Link>
                    <Link href="/">Home</Link>
                </div>
                <div className="footerSection">
                    <h4>Resources</h4>
                    <Link href="/doc">API Docs</Link>
                    <Link href="/pricing">Pricing</Link>
                    <Link href="/about">About Us</Link>
                </div>
            </div>
            <div className="footerBottom">
                <p>&copy; 2024 DataGrid. All rights reserved. Building accessible market data for developers.</p>
            </div>
        </footer>
    );
}