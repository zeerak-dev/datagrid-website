import Hero from "./components/Hero";
import Features from "./components/Features";
import CodePreview from "./components/CodePreview";

export default function Home() {
    const features = [
        {
            title: "Real-Time Data",
            description: "Access live product and pricing data from multiple stores through a single, developer-friendly API."
        },
        {
            title: "Developer Friendly",
            description: "Work with clean JSON responses, simple endpoints, and a workflow designed for fast integration."
        },
        {
            title: "Smart Store Coverage",
            description: "Track products across multiple supported stores with structured results and unified search."
        },
        {
            title: "Built for Scale",
            description: "From quick health checks to deep crawl operations, DataGrid gives teams the tools to monitor market data with confidence."
        }
    ];

    return (
        <main className="pageContent">
            <Hero
                title="Real-Time Product Data APIs for Modern Businesses"
                subtitle="DataGrid helps businesses discover, compare, and monitor product prices in real time with fast, structured APIs built for modern workflows."
                ctaText1="Start Free"
                ctaText2="View Docs"
                ctaLink1="/signup"
                ctaLink2="/doc"
            />
            <Features
                title="Why Businesses Choose DataGrid"
                subtitle=""
                features={features}
            />
            <CodePreview />
        </main>
    );
}