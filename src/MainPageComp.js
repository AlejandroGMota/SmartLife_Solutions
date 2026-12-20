import React, { useState } from 'react';
import './index.css';
import MainHeader from './MainHeader';
import Caroussel from './Caroussel';
import Fundas from './Fundas';
import Micas from './Micas';
import Cargadores from './Cargadores';
import Audifonos from './Audifonos';
import Footer from './Footer';
import { CART_KEY, agregarAlCarrito, leerCarrito } from './cart';


function MainPageComp() {


    // El carrito vive en el estado para que el contador, la lista y el total
    // se vuelvan a pintar en cada clic, también al sumar un producto repetido.
    const [cart, setCart] = useState(() => leerCarrito());

    const addToCart = (product) => {
      setCart((actual) => {
        const nuevo = agregarAlCarrito(actual, product);
        localStorage.setItem(CART_KEY, JSON.stringify(nuevo));
        return nuevo;
      });
    };

  
  
    return (

    <div>
    <MainHeader cartItems={cart} />
    <Caroussel />
    <Fundas addToCart={addToCart} />
    <Micas addToCart={addToCart} />
    <Cargadores addToCart={addToCart} />
    <Audifonos addToCart={addToCart} />
    <Footer />
    </div>
    );
  }
  
  export default MainPageComp;








  


