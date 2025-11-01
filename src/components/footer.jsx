import React from 'react';
import '../App.css';

const Footer = () => {
    return (
        <footer className="container-fluid bg-primary navbar-dark text-center text-lg-start position-fixed  z-3 mt-4 >"style={{ bottom: 0, left: 0, width: "100%" }}>
            <div className="text-center text-white p-3" >
                © 2024 MeteoApp. All rights reserved.
            </div>
        </footer>
    )
}
export default Footer;