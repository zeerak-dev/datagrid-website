import styles from "./docs.module.css";

export default function DocsPage() {
    return (
        <main className={styles.docs}>

            <h1>DataGrid API Docs</h1>

            <p>
                Use our REST API to fetch product and pricing data.
            </p>

            <div className={styles.endpoint}>
                <h3>GET /api/search</h3>
                <p>Search products by keyword.</p>
            </div>

            <div className={styles.endpoint}>
                <h3>GET /api/crawl</h3>
                <p>Retrieve store product listings.</p>
            </div>

        </main>
    );
}