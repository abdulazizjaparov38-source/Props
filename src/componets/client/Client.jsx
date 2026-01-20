function Client({ title, highlight, name, text }) {
  return (
    <section className="client">
      <h2>
        {title} <span>{highlight}</span>
      </h2>

      <div className="client-box">
        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
          alt="room"
        />

        <div>
          <h4>{name}</h4>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}

export default Client;
