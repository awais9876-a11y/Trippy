import { Component, useState } from "react";
import { Link } from "react-router-dom";
import { menuItems } from "./MenuItems.jsx";
import "./Navbar.css";
import SignUp from "./SignUp.jsx";

class Navbar extends Component {
  state = { clicked: false };
  handleClick = () => {
    this.setState({ clicked: !this.state.clicked });
  };

  handleSign = () => {
    <SignUp />;
  };

  render() {
    return (
      <nav className="navitems">
        <div className="nav_logo"> Trippy</div>
        <div className="menuIcons" onClick={this.handleClick}>
          <i
            className={
              this.state.clicked
                ? "fa-solid fa-delete-left"
                : "fa-solid fa-bars "
            }
          ></i>
        </div>
        <ul className={this.state.clicked ? "nav_menu active" : "nav_menu"}>
          {menuItems.map((item) => {
            return (
              <li key={item.title}>
                <Link className={item.cName} to={item.URL}>
                  <i className={item.icon}></i>
                  {item.title}
                </Link>
              </li>
            );
          })}
          <button onClick={<SignUp />}>Sign up</button>
        </ul>
      </nav>
    );
  }
}

export default Navbar;
