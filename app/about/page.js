export default function About() {
    return (
        <main className="pageContent">
            <section className="aboutSection">
                <h2 className="fadeInUp fadeDelay1">About DataGrid</h2>
                <p className="aboutIntro fadeInUp fadeDelay2">
                    DataGrid is built for businesses that need reliable product and pricing intelligence without the complexity of manual tracking.
                    We transform scattered store data into structured, actionable information that powers smarter business decisions.
                </p>

                <div className="aboutCard fadeInUp fadeDelay3">
                    <h3>Our Mission</h3>
                    <p>
                        To make real-time market data accessible, usable, and scalable for businesses of all sizes.
                        We believe that product intelligence should be simple, fast, and affordable—removing barriers between your team and the data you need.
                    </p>
                </div>

                <div className="aboutCard fadeInUp fadeDelay4">
                    <h3>Our Vision</h3>
                    <p>
                        We envision a future where businesses monitor markets and make faster decisions through simple, powerful APIs.
                        A world where pricing intelligence, product tracking, and competitive analysis are as simple as calling an endpoint.
                    </p>
                </div>

                <div className="aboutCard fadeInUp fadeDelay5">
                    <h3>Why Choose DataGrid</h3>
                    <p>
                        <strong>Live Data Collection:</strong> Real-time product and pricing data from your target stores.{" "}
                        <strong>Structured API Delivery:</strong> Clean JSON responses ready for immediate integration.{" "}
                        <strong>Developer-First Design:</strong> Built by developers, for developers—simple endpoints, comprehensive docs, and fast support.
                    </p>
                </div>

                <div className="aboutCard fadeInUp fadeDelay5">
                    <h3>Our Story</h3>
                    <p>
                        DataGrid began as a focused product data and pricing engine, built to solve a simple problem: getting real-time market data
                        was too complex and expensive. What started as an internal tool for tracking competitor pricing evolved into a comprehensive
                        platform. Today, DataGrid is a smarter way to monitor online markets, trusted by businesses to deliver the market intelligence
                        they depend on.
                    </p>
                </div>
            </section>
        </main>
    );
}
