import { Outlet } from "react-router-dom";
import NavbarPillMenu from "@/components/navbars/NavbarPillMenu";
import FooterJuggleWordmark from "@/components/sections/footer/FooterJuggleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarPillMenu
          brand="Stack Shack"
          navItems={[
            {
              name: "Burgers",
              href: "#menu"
            },
            {
              name: "Spots",
              href: "#locations"
            },
            {
              name: "Order",
              href: "#order"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          cta={{
            text: "Order now",
            href: "#order"
          }}
          note="Smash burgers in Austin, Texas since 2017"
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterJuggleWordmark
          brand="Stack Shack"
          links={[
            {
              text: "Home",
              href: "#"
            },
            {
              text: "Burgers",
              href: "#menu"
            },
            {
              text: "Spots",
              href: "#locations"
            },
            {
              text: "Contact",
              href: "#contact"
            }
          ]}
          copyright="© 2026 Stack Shack, all rights reserved"
          tagline="Smashed to order in Austin, est. 2017"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/still-life-delicious-american-hamburger-2-1600.webp"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-delicious-fast-food-meal-1600.webp"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/woman-holding-oreo-milkshake-with-whipped-1600.webp"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-delicious-looking-hamburger-arrangement-1600.webp"
            }
          ]}
        />
      </footer>
    </div>
  );
}
