export default function DocsPage() {
    return (
        <main className="pageContent">
            <section>
                <h2 className="fadeInUp fadeDelay1">API Documentation</h2>
                <p className="docsIntro fadeInUp fadeDelay2">
                    Integrate DataGrid in minutes with simple REST endpoints for health checks, product search, and full store crawling.
                    Fast, reliable, and built for developers.
                </p>

                <div className="docSection">
                    <h3>GET /health</h3>
                    <p>
                        Check the health and status of the DataGrid API. Use this to verify connectivity and service availability.
                    </p>
                    <p><strong>Request:</strong></p>
                    <pre>
                        {`curl -X GET https://api.datagrid.io/health \\
  -H "Authorization: Bearer YOUR_API_KEY"`}
                    </pre>
                    <p><strong>Response:</strong></p>
                    <pre>
                        {`{
  "status": "healthy",
  "version": "1.0.0",
  "timestamp": "2024-03-14T10:30:00Z"
}`}
                    </pre>
                </div>

                <div className="docSection">
                    <h3>GET /search</h3>
                    <p>
                        Search for products across supported stores. Returns structured product data including pricing, availability,
                        and store information.
                    </p>
                    <p><strong>Request:</strong></p>
                    <pre>
                        {`curl -X GET 'https://api.datagrid.io/search' \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "query": "laptop",
    "stores": ["amazon", "ebay"],
    "limit": 20
  }'`}
                    </pre>
                    <p><strong>Response:</strong></p>
                    <pre>
                        {`{
  "status": "success",
  "query": "laptop",
  "results": [
    {
      "id": "prod_456",
      "name": "UltraBook Pro 15",
      "price": "$1,299.99",
      "currency": "USD",
      "store": "amazon",
      "url": "https://amazon.com/...",
      "availability": "in_stock",
      "rating": 4.8,
      "reviews": 1250
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 8542
  }
}`}
                    </pre>
                </div>

                <div className="docSection">
                    <h3>GET /crawl</h3>
                    <p>
                        Perform deep store crawls to extract comprehensive product data. Perfect for bulk data collection and
                        market analysis operations.
                    </p>
                    <p><strong>Request:</strong></p>
                    <pre>
                        {`curl -X POST 'https://api.datagrid.io/crawl' \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "store": "amazon",
    "category": "electronics",
    "depth": "full"
  }'`}
                    </pre>
                    <p><strong>Response:</strong></p>
                    <pre>
                        {`{
  "status": "processing",
  "crawl_id": "crawl_789xyz",
  "store": "amazon",
  "progress": 0,
  "estimated_duration": "2 hours",
  "webhook_url": "https://yourdomain.com/webhook",
  "created_at": "2024-03-14T10:30:00Z"
}`}
                    </pre>
                </div>
            </section>
        </main>
    );
}