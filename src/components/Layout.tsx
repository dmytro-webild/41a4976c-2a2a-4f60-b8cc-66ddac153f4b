import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Unique Touch Auto Boby"
          navItems={[
            {
              name: "Services",
              href: "#platform"
            },
            {
              name: "Why Choose Us",
              href: "#work"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            }
          ]}
          primaryButton={{
            text: "Free Estimate",
            href: "#contact"
          }}
          secondaryButton={{
            text: "(424) 777-3000",
            href: "tel:4247773000"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Unique Touch Auto Boby"
          note="Expert collision repair, factory-perfect paint matching, and certified auto body restoration located at 7035 Foothill Blvd, Tujunga, CA 91402. Call (424) 777-3000."
          columns={[
            {
              title: "Location & Phone",
              links: [
                {
                  text: "7035 Foothill Blvd",
                  href: "https://maps.google.com/?q=7035+Foothill+Blvd+Tujunga+CA+91402"
                },
                {
                  text: "Tujunga, CA 91402",
                  href: "https://maps.google.com/?q=7035+Foothill+Blvd+Tujunga+CA+91402"
                },
                {
                  text: "(424) 777-3000",
                  href: "tel:4247773000"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Collision Repair",
                  href: "#platform"
                },
                {
                  text: "Paint Matching",
                  href: "#platform"
                },
                {
                  text: "Frame Alignment",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Why Choose Us",
                  href: "#work"
                },
                {
                  text: "Testimonials",
                  href: "#testimonial-particle-road-1"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Facebook",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            }
          ]}
          copyright="© 2026 Unique Touch Auto Boby. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}
