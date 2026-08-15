import { FeatureItem } from "./components/FeatureItem";
import chatIcon from "../../styles/assets/icon-chat.png";
import moneyIcon from "../../styles/assets/icon-money.png";
import securityIcon from "../../styles/assets/icon-security.png";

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
    <div className="page-container">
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
    </div>
  );
};
