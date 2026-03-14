import Link from "next/link";

export default function Hero({ title, subtitle, ctaText1, ctaText2, ctaLink1, ctaLink2 }) {
    return (
        <section className="hero">
            <h1 className="fadeInUp fadeDelay1">{title}</h1>
            <p className="fadeInUp fadeDelay2">{subtitle}</p>
            <div className="heroButtons">
                <Link href={ctaLink1}>
                    <button className="primaryBtn fadeInUp fadeDelay3">{ctaText1}</button>
                </Link>
                <Link href={ctaLink2}>
                    <button className="secondaryBtn fadeInUp fadeDelay3">{ctaText2}</button>
                </Link>
            </div>
        </section>
    );
}