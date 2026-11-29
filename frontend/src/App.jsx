import GlobalAlert from "./components/GlobalAlert.jsx";
import LayoutFooter from "./components/LayoutFooter.jsx";
import LayoutHeader from "./components/LayoutHeader.jsx";
import { useAppShell } from "./hooks/useAppShell.js";
import { renderRoutePage } from "./routes/lazyPages.jsx";

export default function App() {
  const { route, path, query, catalog, source, compareCount } = useAppShell();

  return (
    <>
      <LayoutHeader route={route} compareCount={compareCount} />
      <div id="main">{renderRoutePage({ path, query, catalog, source })}</div>
      <LayoutFooter />
      <GlobalAlert />
    </>
  );
}
