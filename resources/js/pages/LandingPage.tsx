import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Testimonials from "../components/Testimonials";
import Feature from "../components/Feature";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export default function LandingPage() {
    return (
        <>
            <Navbar />
            <Hero />
            <Testimonials />
            <Feature />
            <ContactForm />
            <Footer />
        </>
    );
}
