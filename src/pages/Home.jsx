import React, { useState} from 'react'
import Hero from '../components/Hero'
import Blog from '../components/Blog'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'
import TopSeller from '../components/TopSeller'

const Home = () => {

    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                return [...prev, { ...product, quantity: 1 }];
            }
        });
    };

    return (
        <div>
            <Hero />
            <Blog />
            <TopSeller addToCart={addToCart} />
            <Testimonials />
            <Footer />
        </div>
    )
}

export default Home