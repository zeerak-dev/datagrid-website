export default function CodePreview() {
    return (
        <section className="codePreview">
            <h2 className="fadeInUp fadeDelay1">Simple API Response</h2>
            <p className="fadeInUp fadeDelay2">Fast, structured, and ready to plug into dashboards, apps, automations, and internal tools.</p>
            <div className="codeBlock fadeInScale fadeDelay3">
                <pre>
                    {`{
  "status": "success",
  "products": [
    {
      "id": "prod_123",
      "name": "DataGrid Pro",
      "price": "$199.99",
      "currency": "USD",
      "store": "amazon",
      "availability": "in_stock",
      "last_updated": "2024-03-14T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 1234
  }
}`}
                </pre>
            </div>
        </section>
    );
}