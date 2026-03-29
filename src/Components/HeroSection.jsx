import heroImage from "../assets/hero.png";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-content">
        <div className="hero-left">
          <span className="hero-badge">Fast Delivery Service</span>

          <h1>
            Заказывай любимую еду
            <span> быстро и удобно</span>
          </h1>

          <p>
            Food Order App — простой и удобный сервис для заказа еды онлайн.
            Выбирай блюда из меню, оформляй заказ и получай всё быстро.
          </p>

          <div className="hero-buttons">
            <a href="#menu" className="hero-btn primary-btn">
              Смотреть меню
            </a>
            <a href="/orders" className="hero-btn secondary-btn">
              Мои заказы
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <h3>20+</h3>
              <p>Блюд в меню</p>
            </div>
            <div className="hero-stat">
              <h3>24/7</h3>
              <p>Доступ к заказам</p>
            </div>
            <div className="hero-stat">
              <h3>Fast</h3>
              <p>Удобный заказ</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-image-box">
            <img src={heroImage} alt="Food delivery" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;