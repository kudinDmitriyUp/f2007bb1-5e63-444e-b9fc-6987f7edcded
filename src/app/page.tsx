"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitLarge from '@/components/sections/hero/HeroSplitLarge';
import AboutPhoneTimeline from '@/components/sections/about/AboutPhoneTimeline';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import FeatureCardTwenty from '@/components/sections/feature/FeatureCardTwenty';
import TestimonialCardEleven from '@/components/sections/testimonial/TestimonialCardEleven';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { AlertCircle, Heart, Building2, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="mediumSizeExtraLargeTitles"
      background="radialGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="neon-glow-border"
      secondaryButtonStyle="minimal"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Ukraine Awareness"
          navItems={[
            { name: "Situation", id: "situation" },
            { name: "Resources", id: "resources" },
            { name: "How to Help", id: "help" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Support Now",
            href: "help"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitLarge
          title="The Situation in Ukraine"
          description="Stay informed about the humanitarian crisis, ongoing conflict, and ways to make a real difference. This is a call to awareness and action."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140176407-seuky8fm.jpg"
          imageAlt="Ukraine flag representing the nation"
          buttons={[
            { text: "Learn More", href: "situation" },
            { text: "Get Involved", href: "help" }
          ]}
        />
      </div>

      <div id="situation" data-section="situation">
        <AboutPhoneTimeline
          tag="Current Situation"
          title="Understanding the Crisis"
          description="Millions of Ukrainians face displacement, humanitarian challenges, and uncertain futures. The international community continues to monitor and respond to the escalating needs. Education, healthcare, and infrastructure remain critical concerns affecting millions of civilians."
          phoneOne={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766138833889-l4gzkqp5.jpg"
          }}
          phoneTwo={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140177985-lfhw904w.jpg"
          }}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="impact" data-section="impact">
        <MetricCardOne
          title="Crisis Impact"
          description="Current statistics reflecting the humanitarian emergency"
          metrics={[
            {
              id: "1",
              value: "6.3M",
              title: "Internally Displaced",
              description: "People displaced within Ukraine",
              icon: AlertCircle
            },
            {
              id: "2",
              value: "14M+",
              title: "In Need of Aid",
              description: "Civilians requiring humanitarian assistance",
              icon: Heart
            },
            {
              id: "3",
              value: "41%",
              title: "Infrastructure Damaged",
              description: "Estimated damage to civilian infrastructure",
              icon: Building2
            },
            {
              id: "4",
              value: "25M+",
              title: "At Risk",
              description: "People facing threat to their livelihoods",
              icon: Users
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="resources" data-section="resources">
        <FeatureCardTwenty
          title="Verified Resources"
          description="Access credible organizations working directly in Ukraine providing humanitarian aid, medical support, and emergency relief. All organizations listed are verified and transparent in their operations."
          images={[
            {
              id: 1,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140179191-4rxyb2xh.jpg"
            },
            {
              id: 2,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140180499-0fia7pmj.jpg"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardEleven
          title="Voices from Ukraine"
          description="Hear directly from those affected and those providing aid on the ground"
          testimonials={[
            {
              id: "1",
              nameTitle: "Olena, Kyiv Resident",
              quote: "The support we receive from the international community gives us hope. We must remain strong and continue fighting for our freedom and independence.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140176407-seuky8fm.jpg"
            },
            {
              id: "2",
              nameTitle: "Dr. Andriy, Medical Professional",
              quote: "Hospitals need continuous supply of medical equipment and medicines. Every donation saves lives. We are grateful for organizations working tirelessly to provide aid.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766138833889-l4gzkqp5.jpg"
            },
            {
              id: "3",
              nameTitle: "Maria, Humanitarian Worker",
              quote: "Our teams work around the clock to deliver food, water, and medical supplies to those in need. International support is critical to reaching vulnerable populations.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140179191-4rxyb2xh.jpg"
            },
            {
              id: "4",
              nameTitle: "Viktor, Aid Organization Director",
              quote: "Transparency and accountability matter. We ensure every donation reaches those who need it most. Your support directly impacts lives on the ground.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140180499-0fia7pmj.jpg"
            },
            {
              id: "5",
              nameTitle: "Natalia, Displaced Family Mother",
              quote: "We lost everything, but with help from aid organizations and supporters worldwide, my children have hope. Thank you for not forgetting about Ukraine.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140177985-lfhw904w.jpg"
            },
            {
              id: "6",
              nameTitle: "Sergii, Volunteer Coordinator",
              quote: "Thousands of volunteers coordinate relief efforts daily. We need sustained global awareness and support to continue this critical work.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140176407-seuky8fm.jpg"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Find answers to common questions about the situation in Ukraine and how you can help"
          faqs={[
            {
              id: "1",
              title: "What is the current humanitarian situation in Ukraine?",
              content: "Over 14 million Ukrainians need humanitarian assistance. There are critical shortages of food, water, medicine, and shelter. Millions have been displaced from their homes. The situation remains fluid and urgent."
            },
            {
              id: "2",
              title: "Which organizations are most trusted for donations?",
              content: "Look for organizations with transparency reports and independent audits. Major trusted organizations include UN agencies, International Committee of the Red Cross, and established NGOs working directly in Ukraine."
            },
            {
              id: "3",
              title: "How can I verify if my donation is being used effectively?",
              content: "Research organizations using charity watchdog sites, check their annual reports and financial statements, and look for independent audits. Avoid organizations that cannot provide clear accountability."
            },
            {
              id: "4",
              title: "What types of aid are needed most urgently?",
              content: "Medical supplies, food, clean water, shelter materials, and fuel are critical. Financial donations are often most flexible and allow organizations to address the most pressing needs."
            },
            {
              id: "5",
              title: "How can I stay informed about the situation?",
              content: "Follow credible news sources, UN reports, and transparent NGO updates. Be cautious of misinformation and verify facts through multiple trusted sources before sharing."
            },
            {
              id: "6",
              title: "Can I help if I'm not able to donate money?",
              content: "Yes. Raise awareness, advocate for policy support, volunteer with organizations, provide expertise, and share credible information. Your voice and visibility matter."
            }
          ]}
          textPosition="left"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="help" data-section="help">
        <ContactCenter
          tag="Take Action"
          title="How You Can Help"
          description="Support verified organizations working directly in Ukraine. Every donation, no matter the size, makes a tangible difference. Stay informed and share credible information about the situation."
          inputPlaceholder="Enter your email"
          buttonText="Get Updates"
          termsText="We respect your privacy. You'll receive verified information about verified organizations helping Ukraine."
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Ukraine Awareness"
          columns={[
            {
              title: "Information",
              items: [
                { label: "Situation Updates", href: "situation" },
                { label: "Resources", href: "resources" },
                { label: "FAQ", href: "faq" }
              ]
            },
            {
              title: "Action",
              items: [
                { label: "How to Help", href: "help" },
                { label: "Verified Organizations", href: "resources" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Learn More",
              items: [
                { label: "UN Reports", href: "https://www.un.org" },
                { label: "Credible News", href: "https://www.bbc.com" },
                { label: "Red Cross", href: "https://www.redcross.org" }
              ]
            }
          ]}
          copyrightText="© Ukraine Awareness Initiative 2025. Dedicated to transparent, factual information about the situation in Ukraine."
        />
      </div>
    </ThemeProvider>
  );
}