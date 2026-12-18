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
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-bzmak8fi.jpg?_wi=3",
              imageAlt: "Fiesta Spot smashed cheeseburger",
              nameEn: "Fiesta Spot Smashed Cheeseburger",
              nameAr: "برغر لحم فيستا سبوت المكبوس",
              tagEn: "100% Fresh Beef • Melted Cheddar",
              tagAr: "لحم مكبوس طازج 100% • جبنة شيدر غنية",
              price: "24 SR"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018080-6qwbzeo5.jpg",
              imageAlt: "Fiesta Birria Tacos",
              nameEn: "Fiesta Birria Tacos",
              nameAr: "بيريا تاكو لحم فيستا",
              tagEn: "Slow Cooked Beef • Dipping Broth",
              tagAr: "لحم مطهو بعناية • مرق بيريا مركز",
              price: "24 SR"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp?_wi=3",
              imageAlt: "Crispy chicken tenders and Mexican fries",
              nameEn: "Crispy Chicken Tenders & Mexican Fries",
              nameAr: "ستربس دجاج مقرمش ومكسيكان فرايز",
              tagEn: "Golden Crispy • Signature Dip",
              tagAr: "قرمشة ذهبية • صوص فيستا الخاص",
              price: "15 SR"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018075-7zau5ob6.jpg",
              imageAlt: "Creamy Pasta & Kabsa Bowl",
              nameEn: "Chicken Pasta & Combo Kabsa",
              nameAr: "باستا كريمية وكبسة دجاج",
              tagEn: "Rich Sauce • Savory Herbs",
              tagAr: "صلصة كريمة غنية • أرز كبسة فاخر",
              price: "28 SR"
            }
          ]}
        />
      </div>

      {/* Gourmet Features & Claims Section */}
      <div id="mascot" data-webild-section="FeaturesMascotClaims" data-webild-section-id="FeaturesMascotClaims-1" data-section="mascot">
        <FeaturesMascotClaims
          label="Culinary Excellence"
          title="SMASH EAT & REPEAT"
          useMascotComponent={false}
          imageSrc="https://storage.googleapis.com/webild/users/user_3MADSCziAlAb5QOvY6wGFqwkeep/uploaded-1795961018081-bzmak8fi.jpg?_wi=3"
          imageAlt="Fiesta Spot Gourmet Dining"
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
          badge="Gourmet Quality"
          edges="both"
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
          imageAlt="Fiesta Spot Brand Showcase"
        />
      </div>
    </>
  );
}
