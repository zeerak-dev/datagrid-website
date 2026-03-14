export default function Services() {
    return (
        <main className="pageContent">
            <section>
                <h2 className="fadeInUp fadeDelay1">Our Services</h2>
                <p className="fadeInUp fadeDelay2">
                    Comprehensive product data solutions designed for modern businesses.
                    Choose the services that fit your workflow and scale with your needs.
                </p>

                <div className="servicesGrid">
                    <div className="serviceCard">
                        <h3>Product Data APIs</h3>
                        <p>
                            Access structured product information including names, descriptions, specifications, and images
                            from multiple retail sources through a single, unified API endpoint. Perfect for product comparison
                            platforms and inventory management systems.
                        </p>
                    </div>

                    <div className="serviceCard">
                        <h3>Price Monitoring</h3>
                        <p>
                            Track real-time pricing changes across your target products and competitors. Get alerts on price
                            drops, competitive positioning, and market trends. Build pricing strategies backed by live market data.
                        </p>
                    </div>

                    <div className="serviceCard">
                        <h3>Store Crawling</h3>
                        <p>
                            Let DataGrid handle the heavy lifting. We crawl retail stores and extract product data at scale.
                            From initial discovery crawls to ongoing monitoring, our infrastructure handles thousands of concurrent
                            requests reliably.
                        </p>
                    </div>

                    <div className="serviceCard">
                        <h3>Data Integration Support</h3>
                        <p>
                            Our team works with you to integrate DataGrid into your existing workflows, dashboards, and systems.
                            From documentation to custom integrations, we ensure your data flows seamlessly where you need it.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
