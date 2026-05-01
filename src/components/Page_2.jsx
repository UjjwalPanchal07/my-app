import "./Page_2.css";
import servicesImage from "../assets/image_1.png";
import { useState } from "react";

const Page_2 = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 1,
      title: "First Home Buyers",
      subtitle: "Buy Your First Home With Confidence",
    },
    {
      id: 2,
      title: "Investment Property Loans",
      subtitle: "Build Wealth Through Smart Property Investment",
    },
    {
      id: 3,
      title: "Refinancing",
      subtitle: "Make Your Loan Work Harder For You",
    },
    {
      id: 4,
      title: "SMSF And Company/Trust Lending",
      subtitle: "Specialised Lending For Complex Structures",
    },
    {
      id: 5,
      title: "Asset Finance",
      subtitle: "Flexible Finance For Life And Business",
    },
  ];

  const handleNext = () => {
    setActiveService((prev) => (prev + 1) % services.length);
  };

  const handlePrev = () => {
    setActiveService((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section className="services-section">
      <div className="services-container">
        {/* LEFT - CONTENT */}
        <div className="services-left">
          <div className="services-header">
            <h2 className="services-title">
              The <span className="highlight">Services</span> We Provide
            </h2>
            <p className="services-subtitle">
              Expert lending solutions designed to help you buy, invest, refinance, and grow with
              confidence.
            </p>
          </div>

          {/* SERVICES LIST */}
          <div className="services-list">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`service-item ${activeService === index ? "active" : ""}`}
                onClick={() => setActiveService(index)}
              >
                <div className="service-number">
                  {String(service.id).padStart(2, "0")}
                </div>
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.subtitle}</p>
                </div>
                <div className="service-arrow">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12H19M19 12L12 5M19 12L12 19"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* NAVIGATION */}
          <div className="services-nav">
            <button className="nav-button prev" onClick={handlePrev}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15 19l-7-7 7-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="nav-button next" onClick={handleNext}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* RIGHT - IMAGE */}
        <div className="services-right">
          <img src={servicesImage} alt="Services" />
          <div className="services-image-placeholder">
            <p>Add service image here</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page_2;
