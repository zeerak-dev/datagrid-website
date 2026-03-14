export default function Features({ title, subtitle, features }) {
    return (
        <section className="features">
            <h2 className="fadeInUp fadeDelay1">{title}</h2>
            <p className="fadeInUp fadeDelay2">{subtitle}</p>
            <div className="featureGrid">
                {features.map((feature, index) => (
                    <div key={index} className="featureCard">
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}