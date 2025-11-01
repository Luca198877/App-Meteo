import React from 'react';
import NavBar from './navBar.jsx';
import Footer from './footer.jsx';
import '../App.css';

function Layout({ children }) {
    return (
        <>
            <div className="animated-background"></div>
            <NavBar />
            {children}
            <Footer />
            
        </>
    )
}
export default Layout;