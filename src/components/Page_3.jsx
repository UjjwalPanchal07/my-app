import "./Page_3.css";

const features = [
  {
    title: "Personalized Services",
    description:
      "Tailored advice and loan solutions designed around your goals, instead of a one-size-fits-all approach.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 11.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4.5 20.5c0-4.5 3.5-8 7.5-8s7.5 3.5 7.5 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Industry Expertise",
    description:
      "In-depth knowledge of lending policies, market trends, and strategies to help you make smarter decisions.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l7.5 4.5v9l-7.5 4.5L4.5 16.5v-9L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12 8.25v7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Strong Lender Relationships",
    description:
      "Access to competitive rates, flexible options, and niche lending solutions through trusted lender networks.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 9.5c0-1.66 1.34-3 3-3h6c1.66 0 3 1.34 3 3v5c0 1.66-1.34 3-3 3H9c-1.66 0-3-1.34-3-3v-5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 12.5h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "End-to-End Support",
    description:
      "Seamless guidance from application through settlement, with ongoing support long after your loan is approved.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 5.5v6.5l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19.5 12.5a7.5 7.5 0 1 1-7.5-7.5 7.5 7.5 0 0 1 7.5 7.5Z" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
];

const Page_3 = () => {
  return (
    <section className="why-choose-section">
      <div className="why-choose-wrapper">
        <div className="why-choose-copy">
          <p className="section-label">Why Choose Us As</p>
          <h2 className="section-title">Your Partner</h2>
          <p className="section-text">
            Lorem ipsum dolor sit amet, sit no errem latine in adipiscing concludaturque
            qui ut qui nihil.
          </p>
        </div>

        <div className="why-choose-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page_3;
