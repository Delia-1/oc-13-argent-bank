import { Transaction } from "./components/Transaction";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useUpdateName } from "../../hooks/useUpdateName";
import { setError } from "./profileSlice";

export const Profile = () => {
  const [formOpened, setFormOpenened] = useState(false);
  const navigate = useNavigate();
  const updateNameHook = useUpdateName();

  const firstName = useSelector((state) => state.profile.firstName);
  const lastName = useSelector((state) => state.profile.lastName);
  const token = useSelector((state) => state.signIn.token);
  const signIn = useSelector((state) => state.signIn);
  const error = useSelector((state) => state.profile.error);
  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token, navigate]);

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

  async function handleEdit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    try {
      await updateNameHook.updateUserName(
        formData.get("firstName"),
        formData.get("lastName"),
        token,
      );
      setFormOpenened(false);
    } catch (error) {
      throw error;
    }
  }

  return (
    <div className="page-container">
      <main className="main bg-dark">
        <div className="header">
          <h1>
            Welcome back
            <br />
            {firstName} {lastName}
          </h1>
          {!formOpened ? (
            <button
              className="edit-button"
              onClick={() => setFormOpenened(true)}
            >
              Edit Name
            </button>
          ) : (
            <form onSubmit={handleEdit} className="form-profile">
              <div className="inputs-section">
                <div className="input-wrapper-profile">
                  <label htmlFor="firstName" className="sr-only">
                    firstName
                  </label>
                  <input type="text" name="firstName" placeholder={firstName} />
                </div>
                <div className="input-wrapper-profile">
                  <label htmlFor="lastName" className="sr-only">
                    lastName
                  </label>
                  <input type="text" name="lastName" placeholder={lastName} />
                </div>
              </div>
              <div className="btns-section">
                <button type="submit" className="save-button">
                  Save
                </button>
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setFormOpenened(false)}
                >
                  Cancel
                </button>
              </div>
              {error ? <small className="error-message">{error}</small> : null}
            </form>
          )}
        </div>
        <h2 className="sr-only">Accounts</h2>
        {transactionData.map((transaction) => {
          return (
            <Transaction key={transaction.key} transaction={transaction} />
          );
        })}
      </main>
    </div>
  );
};
