import "./App.css";
import UseContextTheme from "./tasks/UseContextTheme";
import UseCallbackCounter from "./tasks/UseCallbackCounter";
import UseMemoList from "./tasks/UseMemoList";
import UseRefFocus from "./tasks/UseRefFocus";
import UseReducerTodo from "./tasks/UseReducerTodo";
import ReactMemoOptimization from "./tasks/ReactMemoOptimization";
import BonusHookApp from "./tasks/BonusHookApp";
import HookFormZod from "./tasks/HookFormZod";
import FormikForm from "./tasks/FormikForm";

function App() {
  return (
    <div className="App" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Домашнее задание №5: React Hooks & Forms</h1>

      <section style={{ marginBottom: '40px' }}>
        <UseContextTheme />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <UseCallbackCounter />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <UseMemoList />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <UseRefFocus />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <UseReducerTodo />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <ReactMemoOptimization />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <BonusHookApp />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <HookFormZod />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <FormikForm />
      </section>
    </div>
  );
}

export default App;
