import React, { useState } from 'react'
import Modal from '../../components/modal/Modal'
import ProductCard from '../../components/productCard/ProductCard';
import useModal from '../../hooks/useModal';
import useCart from '../../hooks/useCart';
import useCrud from '../../hooks/useCrud';

const Productions = ({ title, data, category }) => {
    const { isOpen, open, close } = useModal();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const { 
        addToCart,
    } = useCart();
    const {items: deshes} = useCrud('deshes');
    data ? data = data : data = deshes;
    
    const openProductModal = (product) => {
        setSelectedProduct(product);
        open();
    };
    if (!title && category == null) {
        title = "Все продукты";
    } else if (!title && category != null) {
        title = data[0]?.category?.name;
    }
    return (
        <>
            <section className="production">
                <div className="production__content">
                    <h2 className="title title_md">{title}</h2>

                    <div className="production__cards">
                        {data.map((product, index) => (
                            <ProductCard 
                                key={index}
                                tag={product.tag}
                                img={product.img}
                                name={product.name}
                                desc={product.description}
                                price={product.price}
                                product={product}
                                open={openProductModal}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <Modal isOpen={isOpen} onClose={close}>
                {selectedProduct && (
                    <div className='production-modal'>
                        <div className='production-modal__content'>
                            <div className='production-modal__img'>
                                <img 
                                    src={import.meta.env.VITE_API_URL_FILE + selectedProduct.img}
                                    alt={selectedProduct.name}
                                />
                            </div>
                            <div className="production-modal__info">
                                <h3 className='title title_md'>{selectedProduct.name}</h3>
                                <p className='desc desc_md'>{selectedProduct.description}</p>
                                <h4 className="title title_sm">Ингредиенты:</h4>
                                {selectedProduct.ingredients.map((ingredient, index) => (
                                    <p key={index} className='desc desc_md'>
                                        {ingredient.name}
                                    </p>
                                ))}
                                <h4 className="title title_sm">БЖУ:</h4>
                                <p className='desc desc_md'>{selectedProduct.nv}</p>
                                <p className='desc desc_md' style={{marginTop: "20px"}}>Цена: {selectedProduct.price}₽</p>
                                <button className='button button-primary' onClick={()=>addToCart(selectedProduct)}>Добавить в корзину</button>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};

export default Productions;

