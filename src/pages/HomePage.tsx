import HeroPopTrio from "@/components/sections/hero/HeroPopTrio";
import FeaturesMascotClaims from "@/components/sections/features/FeaturesMascotClaims";
import StatementWavePhoto from "@/components/sections/statement/StatementWavePhoto";
import StatementCutoutLayers from "@/components/sections/statement/StatementCutoutLayers";
import FeaturesTrailStops from "@/components/sections/features/FeaturesTrailStops";
import StatementStickerCta from "@/components/sections/statement/StatementStickerCta";
import LoaderStackLayers from "@/components/loaders/LoaderStackLayers";

export default function HomePage() {
  return (
    <>
      <LoaderStackLayers
        label="Smashing the patties"
      />

      <div id="menu" data-webild-section="HeroPopTrio" data-webild-section-id="HeroPopTrio-1" data-section="hero">
        <HeroPopTrio
          label="The double"
          title="Smashed stacked dripping"
          description="Two thin patties pressed hard on a hot griddle, American cheese, pickles and Shack sauce on a toasted potato bun. Ready in five minutes."
          cta={{
            text: "Order now",
            href: "#order"
          }}
          introDelay={1.1}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-holding-delicious-burger-with-beef-1600.webp",
              imageAlt: "Hand holding a smashed double cheeseburger with bacon"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-nuggets-with-french-fries-wooden-1600.webp",
              imageAlt: "Nuggets and fries in a dark bowl"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/sweet-strawberry-milkshake-front-view-1600.webp",
              imageAlt: "Strawberry milkshake with whipped cream and a cherry"
            }
          ]}
          sticker={{
            imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/still-life-delicious-american-hamburger-1600.webp",
            imageAlt: ""
          }}
        />
      </div>

      <div id="features-mascot-claims-1" data-webild-section="FeaturesMascotClaims" data-webild-section-id="FeaturesMascotClaims-1" data-section="mascot">
        <FeaturesMascotClaims
          label="Every bite"
          title="Built to make a mess"
          imageSrc="https://storage.googleapis.com/webild/default/templates/burger-restaurant/closeup-shot-tasty-looking-burger-isolated-1600.webp"
          imageAlt="Stacked burger on a black surface"
          claimsLeft={[
            "100% Texas beef",
            "Ground fresh daily",
            "Potato buns"
          ]}
          claimsRight={[
            "Never frozen",
            "Hand-cut fries",
            "Secret Shack sauce"
          ]}
          badge="Twice smashed"
          stickers={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chocolate-milkshake-with-cookies-top-1600.webp"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/high-angle-sweet-potato-fries-with-1600.webp"
            }
          ]}
          edges="top"
        />
      </div>

      <div id="statement-wave-photo-1" data-webild-section="StatementWavePhoto" data-webild-section-id="StatementWavePhoto-1" data-section="photo-band">
        <StatementWavePhoto
          imageSrc="https://storage.googleapis.com/webild/default/templates/burger-restaurant/grilling-process-preparing-meat-cutlets-burgers-1600.webp"
          imageAlt="Burger patties searing on a hot flat top"
          label="Hot off the flat top"
        />
      </div>

      <div id="statement-cutout-layers-1" data-webild-section="StatementCutoutLayers" data-webild-section-id="StatementCutoutLayers-1" data-section="layers">
        <StatementCutoutLayers
          label="No shortcuts"
          titleLines={[
            "Every stack",
            "loaded with",
            "cheese and",
            "attitude"
          ]}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/closeup-shot-cook-placing-fried-bacon-1600.webp"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-melted-cheese-burger-1600.webp"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/front-view-burger-table-1600.webp"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/classic-burger-with-french-fries-beer-1600.webp"
            }
          ]}
        />
      </div>

      <div id="locations" data-webild-section="FeaturesTrailStops" data-webild-section-id="FeaturesTrailStops-1" data-section="locations">
        <FeaturesTrailStops
          label="Pick up"
          title="Five shacks across Austin"
          description="Every Stack Shack grills to order from 11am till late. Order ahead on the app and your bag is waiting on the counter when you walk in."
          items={[
            {
              title: "East Sixth",
              description: "1104 E 6th St, open till 3am",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fresh-hamburger-black-gloves-1600.webp",
              imageAlt: "Gloved hand holding a burger against night lights"
            },
            {
              title: "South Congress",
              description: "1720 S Congress Ave, the first shack",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/fast-food-menu-two-person-cafe-1600.webp",
              imageAlt: "Two burgers and fries on a wooden table by the window"
            },
            {
              title: "Mueller",
              description: "1801 Aldrich St, with a big patio",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/burger-menu-two-pax-with-soft-1600.webp",
              imageAlt: "Burgers, fries and colas on a leafy patio"
            },
            {
              title: "The Domain",
              description: "11410 Century Oaks Ter, drive through",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/person-enjoying-some-takeaway-burger-1600.webp",
              imageAlt: "Bacon burger in an open takeout box"
            },
            {
              title: "Zilker",
              description: "2201 Barton Springs Rd, near the park",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/chicken-burger-served-with-fries-basket-1600.webp",
              imageAlt: "Burger and fries on a board in the grass"
            }
          ]}
        />
      </div>

      <div id="order" data-webild-section="StatementStickerCta" data-webild-section-id="StatementStickerCta-1" data-section="cta">
        <StatementStickerCta
          label="Hungry yet"
          title="Get it while it's hot"
          description="Order ahead and skip the line, or grab a booth and watch your patties hit the griddle. Free fries on your first app order."
          cta={{
            text: "Order now",
            href: "#order"
          }}
          imageSrc="https://storage.googleapis.com/webild/default/templates/burger-restaurant/vertical-shot-male-s-hand-grabbing-1600.webp"
          imageAlt="Hand lifting the bun off a burger piled with crispy onions"
          sticker={{
            imageSrc: "https://storage.googleapis.com/webild/default/templates/burger-restaurant/close-up-tasty-double-burger-with-1600.webp"
          }}
        />
      </div>
    </>
  );
}
