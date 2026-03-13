export default function Footer() {
    return (
        <footer className="footer">

            <div className="footerBrand">
                <h3>DataGrid</h3>
                <p>Powerful APIs for modern data driven businesses.</p>
            </div>

            <div className="footerLinks">
                <a href="#">Docs</a>
                <a href="#">API</a>
                <a href="#">Support</a>
            </div>

            <p className="copyright">
                © {new Date().getFullYear()} DataGrid
            </p>

        </footer>
    );
}