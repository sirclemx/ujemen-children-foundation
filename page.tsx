const programs = [
  ["Educational sponsorship", "Support school access, fees and learning resources."],
  ["Mentorship and discipleship", "Encourage growth through mentorship and Christian instruction."],
  ["Guardian and community support", "Work with guardians, schools and communities around each child."]
];

export default function HomePage() {
  return <>
    <header><strong>UJEMEN CHILDREN FOUNDATION</strong></header>
    <main>
      <section className="hero">
        <p className="eyebrow">One foundation. One secure record.</p>
        <h1>Creating opportunities for vulnerable children to thrive.</h1>
        <p>We support children through education, Christian discipleship, mentorship and compassionate care.</p>
        <a className="button" href="/about">Learn about UCF</a>
        <a className="button" href="/contact">Contact us</a>
      </section>
      <section>
        <h2>Our programs</h2>
        <div>{programs.map(([title, description]) => <article key={title}>
          <h3>{title}</h3><p>{description}</p>
        </article>)}</div>
      </section>
    </main>
    <footer>Ujemen Children Foundation · Inspired by James 1:27</footer>
  </>;
}
