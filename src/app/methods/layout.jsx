import React from 'react';
import Nav from './../_comp/Nav/page';
import Footer from './../_comp/Footer/page';

export default function Layout({ children }) {
    return (

        <div>
            <Nav />
            <div className='ms-50'>
                {children}
            </div>
            <Footer />
        </div>

    );
}


