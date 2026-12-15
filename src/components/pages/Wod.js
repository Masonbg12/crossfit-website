import { useEffect, useState } from "react";
import { Container, Accordion, Spinner } from "react-bootstrap";
import { sanitizeWodHtml } from "../../utils/sanitize.js";

const FALLBACK_WODS = [
  {
    _id: "demo-1",
    date: new Date().toISOString(),
    title: "Demo WOD: 500m Row + 20 Air Squats",
    content: "<p>Use this fallback workout while the backend is unavailable.</p>",
    imageUrl: null,
  },
];

const getWorkoutDate = (workout) => {
  if (workout.date) return new Date(workout.date);
  if (workout.scheduledDateTime) return new Date(workout.scheduledDateTime);
  return null;
};

function Wod({ setIsLoading }) {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // API URL from environment variables (fallback to localhost for dev)
  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";
  const backendURL = `${API_URL.replace(/\/$/, "")}/data`;

  useEffect(() => {
    const fetchWODs = async () => {
      setIsLoading && setIsLoading(true); // set app loading state
      try {
        const response = await fetch(backendURL);
        if (!response.ok) {
          throw new Error(`Failed to fetch WODs: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        setWorkouts(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
        setWorkouts(FALLBACK_WODS);
      } finally {
        setLoading(false);
        setIsLoading && setIsLoading(false); // clear app loading state
      }
    };
    fetchWODs();
  }, [backendURL, setIsLoading]);

  const now = new Date();
  const visibleWorkouts = workouts.filter((workout) => {
    const workoutDate = getWorkoutDate(workout);
    return !workoutDate || workoutDate <= now;
  });

  // Newest first
  const sortedVisibleWorkouts = [...visibleWorkouts].sort(
    (a, b) => (getWorkoutDate(b) || new Date(0)) - (getWorkoutDate(a) || new Date(0))
  );

  const recentWorkouts = sortedVisibleWorkouts.slice(0, 4);

  // Exclude the recentWorkouts from the archive
  const recentWorkoutIds = new Set(recentWorkouts.map((w) => w._id));
  const archiveWorkouts = workouts.filter((w) => !recentWorkoutIds.has(w._id));

  const organizedArchiveWorkouts = {};
  archiveWorkouts.forEach((workout) => {
    const workoutDate = getWorkoutDate(workout);
    if (!workoutDate) return;
    const year = workoutDate.getFullYear();
    const month = workoutDate.toLocaleString("default", { month: "long" });
    if (!organizedArchiveWorkouts[year]) organizedArchiveWorkouts[year] = {};
    if (!organizedArchiveWorkouts[year][month]) organizedArchiveWorkouts[year][month] = [];
    organizedArchiveWorkouts[year][month].push(workout);
  });

  if (loading) {
    return (
      <div className="page-loader">
        <Spinner animation="border" role="status" style={{ width: "3rem", height: "3rem", color: "var(--bg-dark)" }}>
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3 fw-bold text-uppercase" style={{ letterSpacing: "0.2em" }}>Loading workouts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-loader">
        <p className="fw-bold text-center">Please try again or contact CrossFit XLR8.</p>
      </div>
    );
  }

  const renderWorkout = (workout, { archive = false } = {}) => (
    <article className={`wod-card ${archive ? "wod-archive-card" : ""}`} key={workout._id}>
      {workout.imageUrl && (
        <div className="wod-img">
          <img src={workout.imageUrl} alt={`${workout.title} workout`} loading="lazy" />
        </div>
      )}
      <div className="wod-body">
        <h3>{workout.title}</h3>
        <div
          className="wod-content"
          dangerouslySetInnerHTML={{
            __html: sanitizeWodHtml(workout.content, { stripInlineStyles: !archive }),
          }}
        />
      </div>
    </article>
  );

  return (
    <>
      <div className="page-header">
        <h1>Workout of the Day</h1>
        <p>Stay motivated with our daily workouts tailored to challenge and inspire you.</p>
      </div>

      <section className="section section-lighter">
        <Container className="p-0" style={{ maxWidth: 1140 }}>
          {recentWorkouts.map((workout) => renderWorkout(workout))}
        </Container>
      </section>

      <section className="section section-white">
        <Container className="p-0" style={{ maxWidth: 1140 }}>
          <div className="section-heading">
            <h2 className="poppins-900-main">Archives</h2>
            <div className="section-title-bar" />
          </div>
          <Accordion>
            {Object.keys(organizedArchiveWorkouts)
              .sort((a, b) => b - a)
              .map((year) => (
                <Accordion.Item eventKey={year} key={year}>
                  <Accordion.Header>{year}</Accordion.Header>
                  <Accordion.Body>
                    {Object.keys(organizedArchiveWorkouts[year])
                      .sort((a, b) => new Date(`${b} 1, ${year}`) - new Date(`${a} 1, ${year}`))
                      .map((month) => (
                        <Accordion key={month}>
                          <Accordion.Item eventKey={`${year}-${month}`}>
                            <Accordion.Header>{month}</Accordion.Header>
                            <Accordion.Body>
                              {organizedArchiveWorkouts[year][month].map((workout) =>
                                renderWorkout(workout, { archive: true })
                              )}
                            </Accordion.Body>
                          </Accordion.Item>
                        </Accordion>
                      ))}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
          </Accordion>
        </Container>
      </section>
    </>
  );
}

export default Wod;
