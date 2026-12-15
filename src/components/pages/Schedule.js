function Schedule() {
  const times = ["5:30 AM", "8:30 AM", "12 PM", "4:30 PM", "5:30 PM", "6:30 PM"];
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  // Schedule data: [time][day]
  const schedule = [
    // 5:30 AM
    ["CrossFit", "CrossFit", "CrossFit", "CrossFit", "CrossFit", "-", "-"],
    // 8:30 AM
    ["CrossFit", "CrossFit", "CrossFit", "CrossFit", "CrossFit", "CrossFit", "-"],
    // 12 PM
    ["CrossFit", "CrossFit", "CrossFit", "CrossFit", "CrossFit", "-", "-"],
    // 4:30 PM
    ["CrossFit", "CrossFit", "CrossFit", "CrossFit", "CrossFit", "-", "-"],
    // 5:30 PM
    ["CrossFit", "CrossFit", "CrossFit", "CrossFit", "CrossFit", "-", "-"],
    // 6:30 PM
    ["CrossFit", "-", "CrossFit", "-", "-", "-", "-"],
  ];

  return (
    <>
      <div className="page-header">
        <h1>Weekly Schedule</h1>
        <p>Plan your week with our CrossFit classes and programs.</p>
      </div>
      <section className="section section-lighter">
        <div className="section-inner">
          <div className="table-responsive" style={{ borderRadius: "var(--radius)" }}>
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Time/Day</th>
                  {days.map((day) => (
                    <th key={day}>{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {times.map((time, i) => (
                  <tr key={time}>
                    <td>{time}</td>
                    {schedule[i].map((cell, j) =>
                      // Sunday is a single "Rest Day" cell spanning every row
                      days[j] === "Sunday" ? (
                        i === 0 ? (
                          <td key={j} rowSpan={times.length} className="rest-cell">
                            Rest Day
                          </td>
                        ) : null
                      ) : (
                        <td key={j} className={cell === "-" ? "empty-cell" : "class-cell"}>
                          {cell}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="schedule-note">
            <p>
              <strong>Yoga Schedule:</strong> Wednesday 6:00 PM and Friday 9:30 AM.
              Classes are instructor-based/not included with CrossFit membership.
              Please contact for info.
            </p>
            <a href="/ContactUs">
              *Free trials can be done during any CrossFit class, except Saturdays*
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Schedule;
