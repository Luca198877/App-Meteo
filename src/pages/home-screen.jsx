import React from "react";
import '../App.css';
import Layout from "../components/layout";
import HeroSection from "../components/hero";
import HomeBody from "../components/HomeBody";

const HomePage = () => {
    return (
        <Layout>
            <HeroSection />
            <HomeBody />
        </Layout> 
        )
}

export default HomePage;