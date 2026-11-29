import { Outlet } from "react-router-dom";
import NavbarPillMenu from "@/components/navbars/NavbarPillMenu";
import FooterJuggleWordmark from "@/components/sections/footer/FooterJuggleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarPillMenu
          brand="Fiesta Spot"
          brandLogo="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-bzmak8fi.jpg"
          navItems={[
            {
              name: "Menu",
              href: "#menu"
            },
            {
              name: "Kids Menu",
              href: "#kids-menu"
            },
            {
              name: "Brand & Mascot",
              href: "#mascot"
            },
            {
              name: "Order & Call",
              href: "tel:+966551973351"
            }
          ]}
          cta={{
            text: "+966 55 197 3351",
            href: "tel:+966551973351"
          }}
          note="SMASH, EAT & REPEAT • Call +966 55 197 3351"
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterJuggleWordmark
          brand="Fiesta Spot"
          links={[
            {
              text: "Home",
              href: "#"
            },
            {
              text: "Full Menu",
              href: "#menu"
            },
            {
              text: "Kids Menu",
              href: "#kids-menu"
            },
            {
              text: "Call +966 55 197 3351",
              href: "tel:+966551973351"
            }
          ]}
          copyright="© 2026 Fiesta Spot. All rights reserved. | by veloce labs"
          tagline="SMASH, EAT & REPEAT • Call +966 55 197 3351 • by veloce labs"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-bzmak8fi.jpg?_wi=1"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-09xqf6eh.jpg?_wi=1"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018080-6qwbzeo5.jpg"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018075-7zau5ob6.jpg?_wi=1"
            }
          ]}
        />
      </footer>
    </div>
  );
}
