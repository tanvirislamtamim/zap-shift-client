import React from 'react';
import Banner from './Banner/Banner';
import { Services } from './Services/Services';
import ServicesSection from './Services/ServicesSection';
import ClientSlider from './ClientSlider/ClientSlider';
import Benefit from './Benefit/Benefit';
import Marcent from './Marcent/Marcent';
import HowItWorksSection from './HowItWorksSection/HowItWorksSection';
import PostureProTestimonials from './PostureProTestimonials/PostureProTestimonials';
import FAQSection from './FAQSection/FAQSection';

const Home = () => {
    return (
        <div> 
            <Banner></Banner>
            <HowItWorksSection></HowItWorksSection>
            <ServicesSection></ServicesSection>
            <ClientSlider></ClientSlider>
            <Benefit></Benefit>
            <Marcent></Marcent>
            <PostureProTestimonials></PostureProTestimonials>
            <FAQSection></FAQSection>
        </div>
    );
};

export default Home;