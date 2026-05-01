import "./Page_5.css";
import LoanCalc from "../assets/LoanCalc.png";
import StampCalc from "../assets/StampCalc.png";

const cards = [
  {
    title: "The Loan Calculator",
    description:
      "Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod tempor incididunt.",
    image: LoanCalc,
  },
  {
    title: "Stamp Duty Calculator",
    description:
      "Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod tempor incididunt.",
    image: StampCalc,
  },
];

const Page_5 = () => {
  return (
    <section className="calculator-section">
      <div className="calculator-wrapper">
        <div className="calculator-header">
          <span className="calculator-label">Try </span>
          <span className="calculator-title">Calculators</span>
          <p className="calculator-copy">
            Lorem ipsum dolor sit amet, sit no errem latine in adipiscing concludaturque
            qui ut qui nihil.
          </p>
        </div>

        <div className="calculator-grid">
          {cards.map((card) => (
            <article className="calculator-card" key={card.title}>
              <div className="calculator-card-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <button className="calculator-button">Try Calculator</button>
              </div>
              <div className="calculator-card-image">
                <img src={card.image} alt={card.title} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page_5;
