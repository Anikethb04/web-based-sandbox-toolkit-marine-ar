import { useEffect, useMemo, useState } from "react";
import Dashboard from "./components/Dashboard";
import SceneBuilder from "./components/SceneBuilder";
import { SceneProvider, useScene } from "./state/SceneContext";

const MOCK_PROJECTS = [
  {
    id: "reef-module",
    name: "Coral Reef Basics",
    description: "Introductory module for placing reef species and terrain.",
    updatedAt: "2026-03-20",
  },
  {
    id: "tidal-sim",
    name: "Tidal Interaction Lab",
    description: "Experiment module for motion behaviors and object density.",
    updatedAt: "2026-03-18",
  },
];

function AppShell() {
  const queryView =
    new URLSearchParams(window.location.search).get("view") === "builder"
      ? "builder"
      : "dashboard";
  const [currentView, setCurrentView] = useState(queryView);
  const { resetScene, addObject, state } = useScene();

  const projects = useMemo(() => MOCK_PROJECTS, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shouldLoadDemo = params.get("demo") === "1";

    if (currentView === "builder" && shouldLoadDemo && state.scene.objects.length === 0) {
      addObject("fish");
      addObject("coral");
      addObject("rock");
    }
  }, [addObject, currentView, state.scene.objects.length]);

  const handleCreateNew = () => {
    resetScene();
    setCurrentView("builder");
  };

  return (
    <div className="app-shell">
      {currentView === "dashboard" ? (
        <Dashboard
          projects={projects}
          onCreateNew={handleCreateNew}
          onOpenBuilder={() => setCurrentView("builder")}
        />
      ) : (
        <SceneBuilder onBack={() => setCurrentView("dashboard")} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <SceneProvider>
      <AppShell />
    </SceneProvider>
  );
}
