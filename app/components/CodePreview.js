export default function CodePreview() {
    return (
        <section className="codePreview">
            <h2 className="fadeInUp">Simple API Response</h2>

            <div className="codeBlock fadeInScale">
                <pre>
                    {`{
  "status": "success",
  "price": "$199",
  "source": "amazon"
}`}
                </pre>
            </div>
        </section>
    );
}