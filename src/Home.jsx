
import React from "react";
import { Link } from "react-router-dom";
import RealisticBurgerStage from "./components/RealisticBurgerStage";

const categories = [
  { name: "Burgers", icon: "🍔", description: "Juicy and freshly grilled" },
  { name: "Pizza", icon: "🍕", description: "Oven-baked perfection" },
  { name: "Chicken", icon: "🍗", description: "Crispy and delicious" },
  { name: "Desserts", icon: "🍰", description: "A sweet little treat" },
  { name: "Drinks", icon: "🥤", description: "Refresh your day" },
  { name: "Pasta", icon: "🍝", description: "Made with love" },
];

const foods = [
  {
    name: "The Fusion Burger",
    description: "Double beef, cheddar, fresh lettuce and signature sauce.",
    price: "$12.99",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
    tag: "Bestseller",
  },
  {
    name: "Italian Pizza",
    description: "Fresh mozzarella, tomato and aromatic herbs.",
    price: "$14.50",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700",
    tag: "Popular",
  },
  {
    name: "Crispy Chicken",
    description: "Golden crispy chicken with our special seasoning.",
    price: "$10.99",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700",
    tag: "Chef's choice",
  },
];

export default function Home() {
  return (
    <div className="ff-home">
      <section className="ff-hero">
        <div className="ff-hero-content">
          <span className="ff-eyebrow">
            <span className="ff-eyebrow-dot" />
            FRESH FOOD. BIG FLAVOUR.
          </span>

          <h1>
            Meet your new
            <br />
            <span>favorite burger.</span>
            <br />
            Made to crave.
          </h1>

          <p>
            A juicy, flame-grilled favorite stacked with crisp greens, melted
            cheddar and our signature sauce. Made fresh and at your door in 30 minutes.
          </p>

          <div className="ff-hero-actions">
            <Link to="/menu" className="ff-button ff-button-primary">
              Order the Fusion Burger <span>↗</span>
            </Link>

            <Link to="/about" className="ff-button ff-button-secondary">
              Our story
            </Link>
          </div>

          <div className="ff-hero-stats">
            <div>
              <strong>4.9/5</strong>
              <span>Customer rating</span>
            </div>
            <div>
              <strong>30 min</strong>
              <span>Fast delivery</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Fresh ingredients</span>
            </div>
          </div>
        </div>

        <div className="ff-hero-visual">
          <div aria-hidden="true" className="ff-orbit ff-orbit-one" />
          <div aria-hidden="true" className="ff-orbit ff-orbit-two" />

          <div className="ff-floating-label ff-label-top">
            <span>✦</span> Fresh, never frozen
          </div>

          <div className="ff-floating-label ff-label-bottom">
            <span>★</span> 4.9 · Crowd favorite
          </div>

          <RealisticBurgerStage />

          <div className="ff-hero-caption">
            <span>THE SIGNATURE</span>
            <strong>Fusion Burger</strong>
            <span className="ff-hero-price">$12.99 · made fresh</span>
          </div>
        </div>
      </section>

      <section className="ff-category-section" id="categories">
        <div className="ff-section-heading">
          <div>
            <span className="ff-eyebrow">EXPLORE OUR WORLD</span>
            <h2>What are you craving?</h2>
          </div>
          <Link to="/menu" className="ff-text-link">
            View full menu ↗
          </Link>
        </div>

        <div className="ff-category-grid">
          {categories.map((category) => (
            <Link
              to="/menu"
              className="ff-category-card"
              key={category.name}
            >
              <span className="ff-category-icon">{category.icon}</span>
              <strong>{category.name}</strong>
              <span>{category.description}</span>
              <span className="ff-category-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ff-popular-section" id="popular">
        <div className="ff-section-heading">
          <div>
            <span className="ff-eyebrow">OUR CUSTOMER FAVOURITES</span>
            <h2>Popular right now.</h2>
            <p>Some flavours are simply impossible to resist.</p>
          </div>

          <Link to="/menu" className="ff-text-link">
            Explore menu ↗
          </Link>
        </div>

        <div className="ff-food-grid">
          {foods.map((food) => (
            <article className="ff-food-card" key={food.name}>
              <div className="ff-food-image">
                <img src={food.image} alt={food.name} loading="lazy" />
                <span className="ff-food-tag">{food.tag}</span>
                <span className="ff-food-rating">★ {food.rating}</span>
              </div>

              <div className="ff-food-info">
                <h3>{food.name}</h3>
                <p>{food.description}</p>

                <div className="ff-food-bottom">
                  <strong>{food.price}</strong>
                  <Link to="/menu" className="ff-add-button">
                    Order now +
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ff-promo-section">
        <div className="ff-promo-content">
          <span className="ff-eyebrow">A LITTLE SOMETHING SPECIAL</span>
          <h2>Good food deserves a great deal.</h2>
          <p>
            Bring your favourite people together and discover
            something delicious today.
          </p>
          <Link to="/menu" className="ff-button ff-button-light">
            Find your favourite <span>↗</span>
          </Link>
        </div>

        <div className="ff-promo-decoration">
          <span>🍔</span>
          <span>🍟</span>
          <span>🥤</span>
        </div>
      </section>

      <section className="ff-story-section">
        <div className="ff-story-image">
          <img
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=1000"
            alt="Freshly prepared gourmet burger"
            loading="lazy"
          />
          <div className="ff-story-stamp">
            <strong>FRESH</strong>
            <span>EVERY DAY</span>
          </div>
        </div>

        <div className="ff-story-content">
          <span className="ff-eyebrow">MORE THAN JUST FOOD</span>
          <h2>Made with passion. Served with love.</h2>
          <p>
            At Flavor Fusion, we believe that great food starts with
            great ingredients. Every bite is prepared with care,
            creativity and a passion for unforgettable flavours.
          </p>

          <Link to="/about" className="ff-button ff-button-primary">
            Discover our story <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="ff-quote-section">
        <span className="ff-eyebrow">THE FLAVOR FUSION EXPERIENCE</span>
        <div className="ff-quote-stars">★★★★★</div>
        <h2>
          "Every bite feels like
          <span> something special."</span>
        </h2>
        <p>Good food. Good people. Great memories.</p>
      </section>

      <section className="ff-bottom-cta">
        <div>
          <span className="ff-eyebrow">YOUR NEXT FAVOURITE MEAL AWAITS</span>
          <h2>Ready to taste the difference?</h2>
        </div>
        <Link to="/menu" className="ff-button ff-button-primary">
          Order your food <span>↗</span>
        </Link>
      </section>
    </div>
  );
}
 