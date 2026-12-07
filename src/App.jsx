import "./App.css";

function App() {
  const name = "Ramakrishna";
  const hour = new Date().getHours();
  const date = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  let greeting = "";
  let icon = "";
  let message = "";
  let theme = "";

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
    icon = "🌅";
    message = "A fresh day, a fresh start. Take a deep breath and make today count.";
    theme = "morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
    icon = "☀️";
    message = "Keep the momentum going. Stay focused and remember to recharge.";
    theme = "afternoon";
  } else {
    greeting = "Good Night";
    icon = "🌙";
    message = "You did well today. Relax, rest well, and wake up ready for tomorrow.";
    theme = "night";
  }
  return (
    <div className={`app ${theme}`}>
      <div className="card">
        <div className="icon">{icon}</div>
        <p className="date">{date}</p>
        <h1 className="greeting">{greeting},</h1>
        <h2 className="name">{name}</h2>
        <div className="line"></div>
        <p className="message">{message}</p>
      </div>
    </div>
  );
}

export default App;