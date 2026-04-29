import React from 'react';
import Nav from './../_comp/Nav/page';
import Footer from './../_comp/Footer/page';

export default function Layout({ children }) {
    return (

        <div>
            <Nav />
            <div className='max-sm:ms-33 max-md:ms-38 ms-50'>
                {children}
            </div>
            
        </div>

    );
}


