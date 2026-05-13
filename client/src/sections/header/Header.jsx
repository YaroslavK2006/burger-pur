import React from 'react'
import useCart from '../../hooks/useCart';
import { CART_ROUTE } from '../../router/path';
import { Link } from 'react-router-dom';

const Header = ({title}) => {

const { 
    cartCount, 
  } = useCart();

  return (
     <header className="header">
        <div className="header__content">
            <h1 className="title title_lg">
                {title}
            </h1>
            <div className="header__icons">
                <Link to={CART_ROUTE}>
                    <div className="header-icon__cart">
                        <img src="/img/cart.svg" alt=""/>
                        <span className="cart-count">{cartCount}</span>
                    </div>
                </Link>
            </div>
        </div>
    </header>
  )
}

export default Header
