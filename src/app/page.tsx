const categories = [
  {
    name: "For Her",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "For Him",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=900&q=85",
  },
];

const products = [
  {
    name: "The Linen Blazer",
    price: "$189",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Soft Tailored Trouser",
    price: "$128",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Cotton Poplin Shirt",
    price: "$96",
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Classic Leather Tote",
    price: "$245",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
  },
];

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.5 8.5h13l1 12h-15l1-12Z" />
      <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="store">
      <div className="announcement">
        Complimentary shipping on orders over $150
      </div>

      <header className="header">
        <nav className="nav-left" aria-label="Primary navigation">
          <a href="#new">New In</a>
          <a href="#shop">Shop</a>
          <a href="#story">Our Story</a>
        </nav>

        <a className="brand" href="#" aria-label="Veals home">
          VEALS
        </a>

        <div className="nav-right">
          <button className="icon-button" aria-label="Search">
            <SearchIcon />
          </button>
          <button className="icon-button bag-button" aria-label="Shopping bag">
            <BagIcon />
            <span>0</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="new">
          <div className="hero-image hero-image-left" role="img" aria-label="Woman in timeless neutral clothing" />
          <div className="hero-image hero-image-right" role="img" aria-label="Man in elegant everyday clothing" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">The Spring Edit</p>
            <h1>Quietly<br />confident.</h1>
            <p className="hero-copy">
              Considered pieces for a slower, more intentional wardrobe.
            </p>
            <a className="primary-button" href="#shop">
              Shop the collection
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="categories" id="shop" aria-label="Shop categories">
          {categories.map((category) => (
            <a className="category-card" href="#" key={category.name}>
              <img src={category.image} alt="" />
              <div className="category-shade" />
              <div className="category-label">
                <span>{category.name}</span>
                <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </section>

        <section className="featured">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected for you</p>
              <h2>New arrivals</h2>
            </div>
            <a href="#">View all <span aria-hidden="true">→</span></a>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <a className="product-image" href="#">
                  <img src={product.image} alt={product.name} />
                  <button className="quick-add" type="button" aria-label={`Quick add ${product.name}`}>
                    Quick add
                  </button>
                </a>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.price}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story" id="story">
          <div className="story-image" role="img" aria-label="Natural linen clothing" />
          <div className="story-content">
            <p className="eyebrow">Our philosophy</p>
            <h2>Fewer, better things.</h2>
            <p>
              We create enduring pieces from honest materials, with an emphasis
              on thoughtful details and effortless everyday wear.
            </p>
            <a href="#">Discover our story <span aria-hidden="true">→</span></a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#">VEALS</a>
        <p>Timeless essentials, made with intention.</p>
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">Contact</a>
          <a href="#">Shipping</a>
        </div>
      </footer>
    </div>
  );
}
