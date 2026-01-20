import "./App.css";

function App() {
  const projects = [
    {
      title: "Bed",
      text: "Lorem Ipsum Text",
      price: "$60.34",
      img: "https://images.unsplash.com/photo-1582582621959-48d27397dc69",
    },
    {
      title: "Room",
      text: "Lorem Ipsum Text",
      price: "$70.24",
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    },
    {
      title: "Dining",
      text: "Lorem Ipsum Text",
      price: "$80.74",
      img: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77",
    },
  ];

  return (
    <>
      {/* ===== HEADER ===== */}
      <header className="header">
        <h2 className="logo">
          Good<span>Deals</span>
        </h2>

        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">FAQ</a>
        </nav>

        <button className="menu-btn">Menu</button>
      </header>

      <main className="container">
        {/* ===== HERO ===== */}
        <section className="hero">
          <div className="hero-text">
            <h1>
              Manage Your <span>Property</span> With Us.
            </h1>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>

            <div className="search">
              <input placeholder="Search" />
              <input placeholder="Location" />
              <input placeholder="Pricing" />
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4"
            alt="property"
          />
        </section>

        {/* ===== PROJECTS ===== */}
        <section className="projects">
          <h2>
            Here Are a Few More Of Our <span>Project</span>
          </h2>
          <p>Lorem ipsum is simply dummy text of the printing industry.</p>

          <div className="cards">
            {projects.map((item, index) => (
              <div className="card" key={index}>
                <img src={item.img} alt={item.title} />
                <h4>{item.title}</h4>
                <p>{item.text}</p>
                <span>{item.price}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ===== CLIENT ===== */}
        <section className="client">
          <h2>
            What Our <span>Client Say</span>
          </h2>

          <div className="client-box">
            <img
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
              alt="room"
            />

            <div>
              <h4>Nobel Nehmon</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div>
          <h3>LOGOIPSUM</h3>
          <p>Lorem ipsum is simply dummy text.</p>
        </div>

        <div>
          <h4>INFO</h4>
          <p>Catalog</p>
          <p>Sale</p>
          <p>About us</p>
        </div>

        <div>
          <h4>CONTACT</h4>
          <p>+1 980 971-24-19</p>
          <p>hello@logoipsum.com</p>
        </div>

        <div>
          <h4>FIND US</h4>
          <p>1901 Thornridge Cir.</p>
          <p>10 am – 8 pm</p>
        </div>
      </footer>
    </>
  );
}

export default App;
