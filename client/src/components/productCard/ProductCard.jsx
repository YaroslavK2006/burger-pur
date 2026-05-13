import React, { useEffect, useState } from 'react'
import useCart from '../../hooks/useCart';

const ProductCard = ({ tag, img, name, desc, price, isCart = false, product ,open}) => {
    const { 
        addToCart,
        removeFromCart,
        updateQuantity,
        getProductQuantity
    } = useCart();

    const [cartQuantity, setCartQuantity] = useState(0);

    useEffect(() => {
        if (product?.id_dishes) {
            setCartQuantity(getProductQuantity(product.id_dishes));
        }
    }, [product, getProductQuantity]);
    
    const handleAddToCart = (e) => {
         e.stopPropagation(); 
        if (!product?.id_dishes) return;
        addToCart(product);
        setCartQuantity(prev => prev + 1);
    };

    const handleIncreaseQuantity = () => {
        if (!product?.id_dishes) return;
        const newQuantity = cartQuantity + 1;
        updateQuantity(product.id_dishes, newQuantity);
        setCartQuantity(newQuantity);
    };

    const handleDecreaseQuantity = () => {
        if (!product?.id_dishes || cartQuantity <= 1) return;
        const newQuantity = cartQuantity - 1;
        updateQuantity(product.id_dishes, newQuantity);
        setCartQuantity(newQuantity);
    };

    const handleRemoveFromCart = () => {
        if (!product?.id_dishes) return;
        removeFromCart(product.id_dishes);
        setCartQuantity(0);
    };

    const handleCardClick = () => {
        if (isCart) return;      
        open(product);           
    };

    return (
        <div className="production__card" onClick={handleCardClick}>
            {tag === "sale" ? 
                <img src="/img/fire.svg" alt="Акция" className="tag"/>
            :
                <img src="/img/like.svg" alt="Популярное" className="tag"/>
            }
            
            <img src={import.meta.env.VITE_API_URL_FILE + img} className="production__img" alt={name}/>
            
            <div className="production-card__info">
                <h3 className="title title_sm">
                    {name}
                </h3>
                <p className="desc desc_sm desc_gray">
                    {desc}
                </p>
                <div className="production-card__container">
                    <p className="desc desc_md desc_black">
                        {price}₽
                    </p>
                    {
                        !isCart ? (
                            <button 
                                className="button button_black button_cercle" 
                                onClick={(e)=>handleAddToCart(e)}
                            >
                                +
                            </button>
                        ) : (
                            <div className="production-card__container_count">
                                <button 
                                    className="quantity-btn"
                                    onClick={handleDecreaseQuantity}
                                    disabled={cartQuantity <= 1}
                                >
                                    <p className="desc desc_md desc_black">-</p>
                                </button>
                                <p className="desc desc_md desc_black quantity-display">
                                    {cartQuantity}
                                </p>
                                <button 
                                    className="quantity-btn"
                                    onClick={handleIncreaseQuantity}
                                >
                                    <p className="desc desc_md desc_black">+</p>
                                </button>
                                <button 
                                    className="button button_red button_cercle"
                                    onClick={handleRemoveFromCart}
                                >
                                    ×
                                </button>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default ProductCard