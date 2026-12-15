import HeroPopTrio from "@/components/sections/hero/HeroPopTrio";
import FeaturesMascotClaims from "@/components/sections/features/FeaturesMascotClaims";
import StatementWavePhoto from "@/components/sections/statement/StatementWavePhoto";
import StatementCutoutLayers from "@/components/sections/statement/StatementCutoutLayers";
import StatementStickerCta from "@/components/sections/statement/StatementStickerCta";
import LoaderStackLayers from "@/components/loaders/LoaderStackLayers";
import MenuSection from "@/components/sections/menu/MenuSection";

export default function HomePage() {
  return (
    <>
      <LoaderStackLayers
        label="SMASH, EAT & REPEAT"
      />

      {/* Hero Showcase Section */}
      <div id="hero" data-webild-section="HeroPopTrio" data-webild-section-id="HeroPopTrio-1" data-section="hero">
        <HeroPopTrio
          label="SMASH, EAT & REPEAT"
          title="FIESTA SPOT"
          description="Smashed double patties, crunchy chicken, birria tacos, creamy pastas, kabsa bowls and fresh salads. Call +966 55 197 3351 to order!"
          cta={{
            text: "Call +966 55 197 3351",
            href: "tel:+966551973351"
          }}
          introDelay={0.5}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-holding-delicious-burger-with-beef-1600.webp?_wi=2",
              imageAlt: "Fiesta Spot smashed cheeseburger"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp?_wi=4",
              imageAlt: "Crispy chicken tenders and Mexican fries"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fresh-hamburger-black-gloves-1600.webp?_wi=3",
              imageAlt: "Fiesta Birria Tacos"
            }
          ]}
          sticker={{
            useMascot: true,
            imageAlt: "Fiesta Spot Burger Mascot - Smash, Eat & Repeat",
            cutout: true
          }}
        />
      </div>

      {/* Mascot & Brand Claims Section */}
      <div id="mascot" data-webild-section="FeaturesMascotClaims" data-webild-section-id="FeaturesMascotClaims-1" data-section="mascot">
        <FeaturesMascotClaims
          label="Meet Our Mascot"
          title="SMASH EAT & REPEAT"
          useMascotComponent={true}
          imageSrc="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-bzmak8fi.jpg?_wi=3"
          imageAlt="Fiesta Spot Mascot Burger Character"
          cutout={false}
          claimsLeft={[
            "Fresh Smashed Patties",
            "Crispy Chicken Tenders",
            "Signature Fiesta Sauce"
          ]}
          claimsRight={[
            "Birria Tacos & Quesadillas",
            "Creamy Pasta & Kabsa",
            "Kids Menu Special Meals"
          ]}
          badge="Fiesta Spot"
          stickers={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-09xqf6eh.jpg?_wi=2"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018075-7zau5ob6.jpg?_wi=2"
            }
          ]}
          edges="top"
        />
      </div>

      {/* Complete Interactive Menu Section */}
      <MenuSection />

      {/* Statement Photo Band */}
      <div id="statement-wave-photo-1" data-webild-section="StatementWavePhoto" data-webild-section-id="StatementWavePhoto-1" data-section="photo-band">
        <StatementWavePhoto
          imageSrc="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-09xqf6eh.jpg?_wi=3"
          imageAlt="Fiesta Spot Brand Identity"
          label="SMASH, EAT & REPEAT • CALL +966 55 197 3351"
        />
      </div>

      {/* Cutout Layers Section */}
      <div id="statement-cutout-layers-1" data-webild-section="StatementCutoutLayers" data-webild-section-id="StatementCutoutLayers-1" data-section="layers">
        <StatementCutoutLayers
          label="No Shortcuts"
          titleLines={[
            "Smashed fresh",
            "loaded with",
            "flavor and",
            "attitude"
          ]}
          items={[
            {
              foodKind: "smash-burger",
              imageAlt: "Fresh Smashed Patties"
            },
            {
              foodKind: "birria-taco",
              imageAlt: "Birria Tacos & Quesadillas"
            },
            {
              foodKind: "crispy-chicken",
              imageAlt: "Crispy Chicken Tenders & Wrap"
            },
            {
              foodKind: "pasta-kabsa",
              imageAlt: "Creamy Pastas & Kabsa Bowls"
            }
          ]}
        />
      </div>

      {/* Call To Action & Contact */}
      <div id="contact" data-webild-section="StatementStickerCta" data-webild-section-id="StatementStickerCta-1" data-section="cta">
        <StatementStickerCta
          label="Hungry yet?"
          title="CALL +966 55 197 3351"
          description="Order fresh smashed burgers, crispy wraps, birria tacos, creamy pasta, kabsa bowls, or kids menu items. Ready for pickup or delivery!"
          cta={{
            text: "Call +966 55 197 3351",
            href: "tel:+966551973351"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-bzmak8fi.jpg?_wi=4"
          imageAlt="Fiesta Spot Burger Character"
          sticker={{
            useMascot: true,
            imageAlt: "Fiesta Spot Mascot - Smash, Eat & Repeat"
          }}
        />
      </div>
    </>
  );
}
