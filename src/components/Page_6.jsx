import "./Page_6.css";

const faqs = [
  {
    question: "Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod?",
    answer:
      "Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    open: true,
  },
  {
    question: "Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod?",
    answer: "",
    open: false,
  },
  {
    question: "Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod?",
    answer: "",
    open: false,
  },
  {
    question: "Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod?",
    answer: "",
    open: false,
  },
];

const Page_6 = () => {
  return (
    <section className="faq-section">
      <div className="faq-wrapper">
        <div className="faq-heading">
          <span className="faq-label">Frequently Asked </span>
          <span className="faq-title">Questions</span>
        </div>

        <div className="faq-list">
          {faqs.map((item, idx) => (
            <div key={idx} className={`faq-item ${item.open ? "open" : ""}`}>
              <button className="faq-question">
                <span>{item.question}</span>
                <span className="faq-icon">+</span>
              </button>
              {item.open && <p className="faq-answer">{item.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page_6;
