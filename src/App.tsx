import "./App.css";
import UseContextTheme from "./tasks/UseContextTheme";
import UseCallbackCounter from "./tasks/UseCallbackCounter";

function App() {
  return (
    <div className="App" style={{ padding: '20px' }}>
      <h1>Домашнее задание №5</h1>
      <section style={{ marginBottom: '40px' }}>
        <UseContextTheme />
      </section>
      <hr />
      <section style={{ marginTop: '40px' }}>
        <UseCallbackCounter />
      </section>
    </div>
  );
}

export default App;
