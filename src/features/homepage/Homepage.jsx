import { FeatureItem } from "./components/FeatureItem";
import chatIcon from "../../assets/icon-chat.png";
import moneyIcon from "../../assets/icon-money.png";
import securityIcon from "../../assets/icon-security.png";

export const Homepage = () => {
  const featureItems = [
    {
      key: 1,
      title: "You are our #1 priority",
      description:
        "Need to talk to a representative? You can get in touch through our 24/7 chat or through a phone call in less than 5 minutes.",
      icon: chatIcon,
    },
    {
      key: 2,
      title: "More savings means higher rates",
      description: "More savings means higher rates",
      icon: moneyIcon,
    },
    {
      key: 3,
      title: "Security you can trust",
      description:
        "We use top of the line encryption to make sure your data and money is always safe.",
      icon: securityIcon,
    },
  ];
  return (
    <div classNameName="page-container">
      <nav className="main-nav">
        <a className="main-nav-logo" href="./index.html">
          <img
            className="main-nav-logo-image"
            src="./img/argentBankLogo.png"
            alt="Argent Bank Logo"
          />
          <h1 className="sr-only">Argent Bank</h1>
        </a>
        <div>
          <a className="main-nav-item" href="./sign-in.html">
            <i className="fa fa-user-circle"></i>
            Sign In
          </a>
        </div>
      </nav>
      <main>
        <div className="hero">
          <section className="hero-content">
            <h2 className="sr-only">Promoted Content</h2>
            <p className="subtitle">No fees.</p>
            <p className="subtitle">No minimum deposit.</p>
            <p className="subtitle">High interest rates.</p>
            <p className="text">
              Open a savings account with Argent Bank today!
            </p>
          </section>
        </div>
        <section className="features">
          <h2 className="sr-only">Features</h2>
          {featureItems.map((item) => (
            <FeatureItem key={item.key} item={item} />
          ))}
        </section>
      </main>
      <footer class="footer">
        <p class="footer-text">Copyright 2020 Argent Bank</p>
      </footer>
    </div>
  );
};
