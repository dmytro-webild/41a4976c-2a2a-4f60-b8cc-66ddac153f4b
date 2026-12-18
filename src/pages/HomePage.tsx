import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="auto"
      />

      <LoaderNotchSplit
        brand="Unique Touch Auto Boby"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Precision Auto Repair"
          title="Restoring Your Vehicle to Perfection"
          description="Professional auto body repair and collision services you can trust. We provide precision craftsmanship to get you back on the road safely."
          primaryButton={{
            text: "Get Free Estimate",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Call (424) 777-3000",
            href: "tel:4247773000"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Expertise"
          title="Decades of Excellence in Auto Body Repair"
          items={[
            {
              name: "I-CAR Certified"
            },
            {
              name: "ASE Certified"
            },
            {
              name: "PPG Refinish"
            },
            {
              name: "3M Approved"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Our Services"
          title="Comprehensive Repair Solutions"
          description="From minor cosmetic dents to full collision restorations, we handle it all with precision."
          items={[
            {
              label: "Collision",
              title: "Collision Repair",
              description: "Advanced collision repair solutions using laser frame straightening and high-quality materials.",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-repairing-car-workshop_329181-11818.jpg",
              imageAlt: "Mechanic repairing a car in the workshop",
              cta: {
                text: "Get Free Estimate",
                href: "#contact"
              }
            },
            {
              label: "Painting",
              title: "Precision Painting",
              description: "Factory-perfect paint matching using eco-friendly waterborne products for a seamless finish.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-man-working-with-paint-gun_23-2149878804.jpg",
              imageAlt: "Front view man working with paint gun",
              cta: {
                text: "Get Free Estimate",
                href: "#contact"
              }
            },
            {
              label: "Body Work",
              title: "Dent & Scratch",
              description: "Expert removal of dings, dents, and surface scratches to restore your vehicle's pristine look.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193575.jpg",
              imageAlt: "Close up on car care process",
              cta: {
                text: "Get Free Estimate",
                href: "#contact"
              }
            },
            {
              label: "Structural",
              title: "Frame Alignment",
              description: "Computerized laser frame measurement and unibody straightening to original safety specs.",
              imageSrc: "https://img.b2bpic.net/free-photo/auto-mechanic-pressing-push-button_23-2147897810.jpg",
              imageAlt: "Auto mechanic pressing push button",
              cta: {
                text: "Get Free Estimate",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Proven track record"
          title="Why Choose Unique Touch Auto Boby?"
          description="Numbers speak louder than words when it comes to quality collision repair and certified paint craftsmanship."
          items={[
            {
              value: 15000,
              suffix: "+",
              label: "Cars repaired"
            },
            {
              value: 98,
              suffix: "%",
              label: "Customer satisfaction"
            },
            {
              value: 24,
              suffix: "h",
              label: "Estimate turnaround"
            },
            {
              value: 100,
              suffix: "%",
              label: "Color match accuracy"
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Feedback"
          quote="The best auto shop in the region. My bumper looks brand new again."
          name="Robert M."
          role="Sedan Owner"
          company="Verified Client"
          avatarSrc="https://img.b2bpic.net/free-photo/happy-black-mechanic-taking-notes-while-talking-customer-auto-repair-shop_637285-11587.jpg"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="FAQs"
          title="Frequently Asked Questions"
          description="Get clear answers about our repair services and processes."
          contactLabel="Still Have Questions?"
          contactTitle="Speak directly with our body shop collision estimators at (424) 777-3000."
          contactButton={{
            text: "Call (424) 777-3000",
            href: "tel:4247773000"
          }}
          items={[
            {
              title: "Do you work with all insurance companies?",
              description: "Yes, we work with all major insurance providers and help manage your claim seamlessly."
            },
            {
              title: "How long will my repair take?",
              description: "Turnaround time depends on the scope of damage; we provide a clear estimate upon initial inspection."
            },
            {
              title: "Is there a warranty on your work?",
              description: "We offer a comprehensive lifetime warranty on our craftsmanship for as long as you own the vehicle."
            },
            {
              title: "Can you handle electric vehicles?",
              description: "Our technicians are trained and equipped to safely repair electric vehicles and hybrid models."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get Started"
          title="Request a Free Repair Estimate"
          description="Ready to get your car back on the road? Visit our shop at 7035 Foothill Blvd, Tujunga, CA 91402 or call us at (424) 777-3000 for a free estimate."
          address="7035 Foothill Blvd, Tujunga, CA 91402"
          phone="(424) 777-3000"
          itemsTitle="What happens next"
          items={[
            "We review your details within 24 hours",
            "Our team provides an accurate written quote",
            "We assist with your insurance claim process"
          ]}
          note="Free estimates with no obligation"
          topics={[
            "Collision Repair",
            "Factory Paint Match",
            "Frame Alignment",
            "Dent Removal"
          ]}
          submitText="Get Free Estimate"
          labels={{
            name: "Full name",
            role: "Vehicle make and model",
            phone: "Phone number",
            email: "Email address",
            company: "Insurance provider",
            topic: "Service needed"
          }}
          placeholders={{
            name: "Jane Doe",
            role: "2022 Honda Civic",
            phone: "(424) 777-3000",
            email: "hello@example.com",
            company: "Insurance provider name",
            topic: "Select service type"
          }}
          successText="Thank you! We will review your request within 24 hours."
          sendingText="Sending..."
          errorText="Something went wrong. Please try again."
        />
      </div>
    </>
  );
}
