import { Transaction } from "./components/Transaction";

export const Profile = () => {
  const transactionData = [
    {
      key: 1,
      title: "Argent Bank Checking (x8349)",
      amount: "$2,082.79",
      description: "Available Balance",
    },
    {
      key: 2,
      title: "Argent Bank Savings (x6712)",
      amount: "$10,928.42",
      description: "Available Balance",
    },
    {
      key: 3,
      title: "Argent Bank Credit Card (x8349))",
      amount: "$184.30",
      description: "Current Balance",
    },
  ];

  const handleEdit = () => {};

  return (
    <div className="page-container">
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
          <a className="main-nav-item" href="./user.html">
            <i className="fa fa-user-circle"></i>
            {/* {username} */}Tony
          </a>
          <a className="main-nav-item" href="./index.html">
            <i className="fa fa-sign-out"></i>
            Sign Out
          </a>
        </div>
      </nav>
      <main className="main bg-dark">
        <div className="header">
          <h1>
            Welcome back
            <br />
            Tony Jarvis!
          </h1>
          <button className="edit-button" onClick={handleEdit}>
            Edit Name
          </button>
        </div>
        <h2 className="sr-only">Accounts</h2>
        {transactionData.map((transaction) => {
          return (
            <Transaction key={transaction.key} transaction={transaction} />
          );
        })}
      </main>
      <footer className="footer">
        <p className="footer-text">Copyright 2020 Argent Bank</p>
      </footer>
    </div>
  );
};
