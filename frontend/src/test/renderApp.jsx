import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "@/App.jsx";

/*
 * renderApp — renders the whole site at a given address, e.g.
 * renderApp("/teams"). If main.jsx ever wraps <App /> in something new, wrap
 * it here too.
 */
export default function renderApp(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
