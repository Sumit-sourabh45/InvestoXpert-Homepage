import { ArrowRight, Calendar, Phone } from "lucide-react";
import { email, phone, faqs } from "../data";
import { Appointment, FaqList } from "./controls";
import { Logo, Photo, Contact } from "./ui";

export function Connect() {
  return (
    <>
      <section className="connect">
        <div className="wrap">
          <h2>Your Dream Home Is Just One Connection Away</h2>
          <p>
            A personalized experience, expert guidance, and the right
            opportunities, all connected to help you invest with confidence.
          </p>
          <Contact>Connect With Us Now</Contact>
          <div>
            <Photo name="family" sizes="575px" />
          </div>
        </div>
      </section>
      <section className="conversation" id="contact">
        <div>
          <span className="label">FREQUENTLY ASKED QUESTIONS</span>
          <h2>
            Every Great Investment Starts With <em>A Conversation</em>
          </h2>
          <p>
            Whether you’re buying your first home or expanding your portfolio,
            connect with our advisors to discover opportunities aligned with
            your goals.
          </p>
          <div className="actions">
            <Appointment>
              <Calendar /> Schedule a free consultation <ArrowRight />
            </Appointment>
            <a className="button" href={"tel:" + phone}>
              <Phone /> Talk to an investment advisor
            </a>
          </div>
        </div>
        <div>
          <Photo name="meeting" sizes="50vw" />
        </div>
      </section>
      <FaqList questions={faqs} />
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div>
        <Logo />
        <p>
          InvestoXpert is one of the fastest growing companies in real estate
          arena offering comprehensive real estate solutions to fulfill myriad
          requirements of customers.
        </p>
      </div>
      <div>
        <h3>Contact Us</h3>
        <p>C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)</p>
        <a href={"tel:" + phone}>CALL US: 9880083870</a>
        <a href={"mailto:" + email}>MAIL US: {email}</a>
      </div>
      <div>
        <h3>Contact Us</h3>
        <a href="#home">Home</a>
        <a href={"mailto:" + email + "?subject=Careers"}>Careers</a>
        <a href="#about">About Us</a>
        <a href="#contact">Contact Us</a>
      </div>
      <div>
        <h3>Resources</h3>
        <a href="https://www.investoxpert.com/privacy-policy">Privacy Policy</a>
        <a href="https://www.investoxpert.com/blog">Blog</a>
      </div>
    </footer>
  );
}
