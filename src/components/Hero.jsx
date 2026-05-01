import "./Hero.css";
import heroImage from "../assets/heroman.png";

import logo1 from "../assets/logo1.svg";
import logo2 from "../assets/logo2.svg";
import logo4 from "../assets/logo4.svg";
import logo5 from "../assets/logo5.svg";
import logo6 from "../assets/logo6.svg";

const Hero = () => {
  return (
    <>
      <section className="hero-blue">

        {/* LEFT */}
        <div className="hero-left-blue">
          <h1 className="fade-up delay-1">
            Your Trusted Mortgage Broker <br />
            For Smarter Loans
          </h1>

          <p className="fade-up delay-2">
            Compare lenders, secure smarter loans, and get expert guidance
            for a smoother mortgage journey.
          </p>

          <div className="hero-buttons fade-up delay-3">
            <button className="btn-primary">
              Book a Consultation
            </button>

            <button className="btn-outline">
              Explore Our Services
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right-blue">
          <img src={heroImage} alt="hero" />
        </div>

      </section>

      {/* MARQUEE */}
      <section className="marquee">
        <div className="marquee-container">
          <div className="marquee-track">

            {[logo1, logo2, logo4, logo5, logo6,
              logo1, logo2, logo4, logo5, logo6].map((logo, i) => (
              <div className="logo-item" key={i}>
                <img src={logo} alt="" />
                <span>
                  {["PayFlow","MoneyMax","TradeX","WalletSky","CubePay"][i % 5]}
                </span>
              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;