"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Sparkles, Bed, Star, Calendar } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Rooms", id: "rooms" },
            { name: "Amenities", id: "amenities" },
            { name: "Location", id: "about" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Grand Heritage Hotel"
          button={{
            text: "Book Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Experience Luxury Redefined"
          description="Discover unparalleled elegance and comfort at Grand Heritage Hotel, where every moment becomes a cherished memory"
          tag="5-Star Excellence"
          tagIcon={Award}
          buttons={[
            {
              text: "Book Your Stay",
              href: "contact"
            },
            {
              text: "Explore Rooms",
              href: "rooms"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/24805054/pexels-photo-24805054.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Luxury hotel exterior at sunset with elegant architecture"
        />
      </div>

      <div id="amenities" data-section="amenities">
        <FeatureCardThree
          title="World-Class Amenities"
          description="Indulge in our premium facilities designed to enhance your stay"
          tag="Premium Services"
          tagIcon={Sparkles}
          features={[
            {
              id: "01",
              title: "Personal Concierge",
              description: "24/7 dedicated concierge service to assist with reservations, tours, and special requests",
              imageSrc: "https://images.pexels.com/photos/6474521/pexels-photo-6474521.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Professional hotel concierge providing personalized service"
            },
            {
              id: "02",
              title: "Luxury Spa & Wellness",
              description: "Award-winning spa with rejuvenating treatments and state-of-the-art fitness center",
              imageSrc: "https://images.pexels.com/photos/31865248/pexels-photo-31865248.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Elegant spa and wellness center with modern amenities"
            },
            {
              id: "03",
              title: "Fine Dining Experience",
              description: "Michelin-starred restaurant offering exquisite cuisine and premium wine selection",
              imageSrc: "https://images.pexels.com/photos/2291636/pexels-photo-2291636.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Elegant fine dining restaurant with sophisticated ambiance"
            }
          ]}
        />
      </div>

      <div id="rooms" data-section="rooms">
        <ProductCardTwo
          title="Luxury Accommodations"
          description="Choose from our selection of elegant rooms and suites"
          tag="Premium Stays"
          tagIcon={Bed}
          products={[
            {
              id: "1",
              brand: "Grand Heritage",
              name: "Deluxe King Room",
              price: "$299/night",
              rating: 5,
              reviewCount: "2.8k",
              imageSrc: "https://images.pexels.com/photos/189333/pexels-photo-189333.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Elegant deluxe king room with modern amenities"
            },
            {
              id: "2",
              brand: "Grand Heritage",
              name: "Presidential Suite",
              price: "$899/night",
              rating: 5,
              reviewCount: "1.2k",
              imageSrc: "https://images.pexels.com/photos/14917460/pexels-photo-14917460.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Luxurious presidential suite with elegant living area"
            },
            {
              id: "3",
              brand: "Grand Heritage",
              name: "Executive Room",
              price: "$449/night",
              rating: 5,
              reviewCount: "1.9k",
              imageSrc: "https://images.pexels.com/photos/15559299/pexels-photo-15559299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Modern executive room perfect for business travelers"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Guest Experiences"
          description="Discover what our valued guests say about their stay"
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "CEO, TechVision Corp",
              testimonial: "Absolutely exceptional service and attention to detail. The staff went above and beyond to make our corporate retreat memorable. Every aspect exceeded our expectations.",
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Sarah Johnson"
            },
            {
              id: "2",
              name: "James Mitchell",
              role: "Travel Blogger",
              testimonial: "Having stayed at luxury hotels worldwide, Grand Heritage truly stands out. The combination of elegant design, impeccable service, and prime location is unmatched.",
              imageSrc: "https://images.pexels.com/photos/3777570/pexels-photo-3777570.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of James Mitchell"
            },
            {
              id: "3",
              name: "Maria Rodriguez",
              role: "Wedding Planner",
              testimonial: "We've hosted dozens of weddings here, and the team consistently delivers perfection. The attention to detail and seamless coordination make every event magical.",
              imageSrc: "https://images.pexels.com/photos/5778311/pexels-photo-5778311.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Maria Rodriguez"
            },
            {
              id: "4",
              name: "David Chen",
              role: "Investment Banker",
              testimonial: "The perfect blend of business amenities and luxury comfort. The executive lounge and meeting facilities are top-notch, while the rooms provide excellent relaxation.",
              imageSrc: "https://images.pexels.com/photos/3779427/pexels-photo-3779427.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of David Chen"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Leading Hospitality Brands"
          description="Part of the world's most prestigious hotel networks and partnerships"
          tag="Partnerships"
          tagIcon={Award}
          logos={[
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/17394906/pexels-photo-17394906.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          ]}
          speed={35}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Reservations"
          tagIcon={Calendar}
          title="Book Your Luxury Experience"
          description="Ready to experience unparalleled hospitality? Reserve your stay today and let us create unforgettable memories for you."
          inputPlaceholder="Enter your email for booking"
          buttonText="Reserve Now"
          termsText="By booking with us, you agree to our reservation terms and privacy policy."
          imageSrc="https://images.pexels.com/photos/189295/pexels-photo-189295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Elegant hotel lobby with luxurious interior design"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Hotel",
              items: [
                { label: "Rooms & Suites", href: "rooms" },
                { label: "Amenities", href: "amenities" },
                { label: "Dining", href: "dining" },
                { label: "Events", href: "events" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Concierge", href: "concierge" },
                { label: "Spa & Wellness", href: "spa" },
                { label: "Business Center", href: "business" },
                { label: "Transportation", href: "transport" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Contact Us", href: "contact" },
                { label: "Reservations", href: "reservations" },
                { label: "Guest Services", href: "services" },
                { label: "Reviews", href: "testimonials" }
              ]
            }
          ]}
          copyrightText="© 2025 | Grand Heritage Hotel"
        />
      </div>
    </ThemeProvider>
  );
}