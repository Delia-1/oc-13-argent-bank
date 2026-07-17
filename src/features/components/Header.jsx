import argentBankLogo from "../../assets/argentBankLogo.png";
// import useSearchParam

// check du param por afficher la bonne variante de header
export const Header = () => {
  return (
    <nav className="main-nav">
      <a className="main-nav-logo" href="./index.html">
        <img
          className="main-nav-logo-image"
          src={argentBankLogo}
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
  );
};

//Login code dans profile

//   <div>
//         <a className="main-nav-item" href="./user.html">
//           <i className="fa fa-user-circle"></i>
//           {/* {username} */}Tony
//         </a>
//         <a className="main-nav-item" href="./index.html">
//           <i className="fa fa-sign-out"></i>
//           Sign Out
//         </a>
//       </div>
