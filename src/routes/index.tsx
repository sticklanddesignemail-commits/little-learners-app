import { createFileRoute } from "@tanstack/react-router";

const TITLE = "The Land of Stick: Adventure App";
const DESCRIPTION =
  "Join Stick, Big Feet, Stretch, Twiggles and Wags on a journey to The Wishing Tree: stories, games and wishes for children.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The game itself lives in public/game (see AGENTS.md); this page shows it full-screen.
function Index() {
  return (
    <main className="fixed inset-0 bg-brand">
      <h1 className="sr-only">The Land of Stick</h1>
      <iframe
        src="/game/index.html"
        title="The Land of Stick game"
        allow="autoplay; fullscreen; web-share; clipboard-write"
        className="block h-full w-full border-0"
      />
    </main>
  );
}
