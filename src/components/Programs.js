import { Row, Col } from "react-bootstrap";

const programs = [
  {
    title: "CrossFit",
    text: "CrossFit is a fitness program that produces measurable outcomes through lifestyle changes, centered on training and nutrition. Workouts consist of constantly varied, high-intensity, functional movements, and are most fun and effective among friends at our gym.",
  },
  {
    title: "CrossFit Kids",
    text: "CrossFit Kids is a seasonal program that teaches foundational movement patterns, providing children with a portion of their prescribed amount of exercise for the week, improving muscular fitness, and discussing roles for food while keeping the class and it's information fun and engaging.",
  },
  {
    title: "Yoga",
    text: "Our yoga is a functional alignment class with focus on joint alignment and muscle engagement in each pose. Students are encouraged to focus on their breath and alignment throughout the session.",
  },
];

function Programs() {
  return (
    <section className="section section-lighter">
      <div className="section-inner">
        <div className="section-heading">
          <span className="eyebrow">What we offer</span>
          <h2 className="poppins-900-main">Our Programs</h2>
          <div className="section-title-bar" />
          <p>Explore our programs tailored to all fitness levels.</p>
        </div>
        <Row className="g-4">
          {programs.map((p) => (
            <Col xs={12} md={4} key={p.title}>
              <div className="program-card">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}

export default Programs;
