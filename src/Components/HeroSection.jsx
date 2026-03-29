import heroImage from "../assets/hero.png";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-bg-shape hero-shape-1"></div>
      <div className="hero-bg-shape hero-shape-2"></div>

      <div className="container hero-content">
        <div className="hero-left fade-up">
          <span className="hero-badge">Fast Delivery • Fresh Food • Easy Order</span>

          <h1>
            Заказывай любимую еду
            <span> быстро, вкусно и удобно</span>
          </h1>

          <p>
            Современный food delivery сервис: красивый интерфейс, удобное меню,
            быстрый поиск, оформление заказа и просмотр истории заказов в одном месте.
          </p>

          <div className="hero-buttons">
            <a href="#menu" className="hero-btn primary-btn">
              Смотреть меню
            </a>
            <a href="/orders" className="hero-btn secondary-btn">
              Мои заказы
            </a>
          </div>

          <div className="hero-features">
            <div className="hero-feature-card">
              <span>⚡</span>
              <div>
                <h4>Быстрый заказ</h4>
                <p>Удобный интерфейс для выбора еды</p>
              </div>
            </div>

            <div className="hero-feature-card">
              <span>🍔</span>
              <div>
                <h4>Большое меню</h4>
                <p>Разные категории блюд и напитков</p>
              </div>
            </div>

            <div className="hero-feature-card">
              <span>🛵</span>
              <div>
                <h4>Delivery style</h4>
                <p>Интерфейс в стиле современных сервисов</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-right fade-in">
          <div className="hero-image-box floating-card">
            <img src={heroImage} alt="Food delivery" />
            <div className="hero-mini-badge badge-top">🔥 Hot deals</div>
            <div className="hero-mini-badge badge-bottom">⭐ Top rated meals</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;