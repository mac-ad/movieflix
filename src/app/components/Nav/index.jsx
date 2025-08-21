import { faBars, faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import "./nav.css";
import Button1 from "../common/Button1";
import TransparentBgBtn from "../common/TransparentBgBtn";
import { Link } from "react-router-dom";
import Logo from "../common/Logo";
import { navItems } from "../../statics/constants";

const Nav = () => {
  const [showMobNav, setShowMobNav] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const mobileNavHandler = () => {
    setShowMobNav((prev) => !prev);
  };

  const showSearchHandler = () => {
    setShowSearch((prev) => !prev);
  };

  return (
    <div className="nav-container ">
      <nav className="wrapper">
        <Logo />
      </nav>
      {/* <ul className={`nav-list mobile ${showMobNav ? "visible" : ""}`}>
        <TransparentBgBtn>
          <Link to="/browse">
            <li>browse</li>
          </Link>
        </TransparentBgBtn>
        <TransparentBgBtn>
          <Link to="/movies">
            <li>movies</li>
          </Link>
        </TransparentBgBtn>
        <TransparentBgBtn>
          <Link to="/tv-shows">
            <li>tv shows</li>
          </Link>
        </TransparentBgBtn>
      </ul> */}
    </div>
  );
};

export default Nav;
