import { useStore } from "@nanostores/solid";
import { createSignal } from "solid-js";
import { activeSection } from "../store.js";

export default function Counter() {
  const $activeSection = useStore(activeSection);
  const [count, setCount] = createSignal(0);

  return (
    <div class="island-card">
      {/* This text updates when the Vanilla Menu is clicked */}
      <h3>Currently Viewing: {$activeSection()}</h3>

      <p>
        {$activeSection()} Click Count: {count()}
      </p>
      <button onClick={() => setCount(count() + 1)}>Increment</button>
    </div>
  );
}
