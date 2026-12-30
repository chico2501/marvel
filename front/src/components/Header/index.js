import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png';

const Header = () => (
  <header className="fixed z-[1] flex h-[52px] w-full justify-center border-b border-line bg-surface px-[30px]">
    <Link to="/">
      <img src={logo} alt="Rocketshoes" className="h-full" />
    </Link>
  </header>
);

export default Header;
