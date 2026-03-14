export default function Pricing() {
    return (
        <main className="pageContent">
            <section>
                <h2 className="fadeInUp fadeDelay1">Simple Pricing for Growing Data Needs</h2>
                <p className="fadeInUp fadeDelay2">
                    Scale your product data workflow affordably. Choose a plan that matches your current needs and upgrade as you grow.
                </p>

                <div className="pricingGrid">
                    <div className="priceCard">
                        <h3>Starter</h3>
                        <div className="price">$19</div>
                        <div className="price-period">per month, billed monthly</div>
                        <ul>
                            <li>✓ 1,000 requests per month</li>
                            <li>✓ Basic API access</li>
                            <li>✓ Standard support</li>
                            <li>✓ Ideal for prototypes and internal tools</li>
                        </ul>
                        <button>Get Started</button>
                    </div>

                    <div className="priceCard">
                        <h3>Growth</h3>
                        <div className="price">$79</div>
                        <div className="price-period">per month, billed monthly</div>
                        <ul>
                            <li>✓ 10,000 requests per month</li>
                            <li>✓ Advanced API access</li>
                            <li>✓ Priority support</li>
                            <li>✓ Best for production use cases</li>
                        </ul>
                        <button>Get Started</button>
                    </div>

                    <div className="priceCard">
                        <h3>Enterprise</h3>
                        <div className="price">Custom</div>
                        <div className="price-period">tailored for your needs</div>
                        <ul>
                            <li>✓ Custom request limits</li>
                            <li>✓ Dedicated support</li>
                            <li>✓ Tailored integrations</li>
                            <li>✓ Built for serious data operations</li>
                        </ul>
                        <button>Contact Sales</button>
                    </div>
                </div>
            </section>
        </main>
    );
}
