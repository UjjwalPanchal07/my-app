import "./Page_4.css";
import image3 from "../assets/image_3.png";

const steps = [
  "Complementary initial consultation to understand your goals",
  "Loan comparison across multiple lenders",
  "Application and submission management",
  "Approval, settlement, and ongoing review",
];

const Page_4 = () => {
  return (
    <section className="process-section">
      <div className="process-wrapper">
        <div className="process-image">
          <img src={image3} alt="Process illustration" />
        </div>

        <div className="process-copy">
          <p className="process-small-title">Here’s How</p>
          <h2 className="process-title">The Process Works</h2>

          <div className="process-list">
            {steps.map((step) => (
              <div className="process-item" key={step}>
                <span className="process-check">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="2" />
                    <path d="M7 12.5l2.5 2.5L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p>{step}</p>
              </div>
            ))}
          </div>

          <button className="process-button">Get Started Today</button>
        </div>
      </div>
    </section>
  );
};

export default Page_4;
