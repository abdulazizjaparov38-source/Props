function Projects({ title, highlight, desc, data }) {
  return (
    <section className="projects">
      <h2>
        {title} <span>{highlight}</span>
      </h2>
      <p>{desc}</p>

      <div className="project-list">
        {data.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.title} />
            <h4>{item.title}</h4>
            <p>{item.text}</p>
            <span>{item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
