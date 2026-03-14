export default function Features() {
    return (
        <section className="features">
            <h2 className="fadeInUp">Why Developers Choose DataGrid</h2>

            <div className="featureGrid">
                <div className="featureCard fadeInScale">
                    <h3>Real-Time Data</h3>
                    <p>Access live product and pricing data from multiple sources instantly.</p>
                </div>

                <div className="featureCard fadeInScale">
                    <h3>Developer Friendly</h3>
                    <p>Clean JSON responses and powerful REST endpoints.</p>
                </div>

                <div className="featureCard fadeInScale">
                    <h3>Fast Infrastructure</h3>
                    <p>Built on modern cloud architecture optimized for speed.</p>
                </div>

                <div className="featureCard fadeInScale">
                    <h3>Secure & Reliable</h3>
                    <p>Enterprise grade reliability with global infrastructure.</p>
                </div>
            </div>
        </section>
    );
}