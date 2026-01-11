import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
import useWindowSize from "../hooks/useWindowSize";
import useDebounce from "../hooks/useDebounce";
import useNetworkStatus from "../hooks/useNetworkStatus";
import useLocalStorage from "../hooks/useLocalStorage";
import useToggle from "../hooks/useToggle";
import useTitle from "../hooks/useTitle";
import useMousePosition from "../hooks/useMousePosition";
import usePrevious from "../hooks/usePrevious";
import useCounter from "../hooks/useCounter";

function HookDemo() {

  const { data, loading } = useFetch("https://jsonplaceholder.typicode.com/users");

  const { values, handleChange } = useForm({ name: "" });

  const size = useWindowSize();

  const debounced = useDebounce(values.name, 500);

  const online = useNetworkStatus();

  const [theme, setTheme] = useLocalStorage("theme", "light");

  const [isOpen, toggleOpen] = useToggle();

  useTitle(`Theme: ${theme}`);

  const mouse = useMousePosition();

  const prevValue = usePrevious(values.name);

  const { count, increment, decrement, reset } = useCounter(10);

  return (
    <div style={{ padding: 20 }}>

      <h1>Custom Hooks Demo</h1>

      <h2>Theme: {theme}</h2>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>

      <h2>Fetch Users</h2>
      {loading ? "Loading..." : data?.length}

      <h2>Form Hook</h2>
      <input name="name" value={values.name} onChange={handleChange} />
      <p>Debounced: {debounced}</p>
      <p>Previous value: {prevValue || "None"}</p>

      <h2>Window Size</h2>
      <p>{size.width} x {size.height}</p>

      <h2>Online Status</h2>
      <p>{online ? "Online" : "Offline"}</p>

      <h2>Mouse Position</h2>
      <p>{mouse.x}, {mouse.y}</p>

      <h2>Toggle Hook</h2>
      <button onClick={toggleOpen}>{isOpen ? "Hide" : "Show"}</button>
      {isOpen && <p>This is toggled content</p>}

      <h2>Counter Hook</h2>
      <p>{count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>

    </div>
  );
}

export default HookDemo;
