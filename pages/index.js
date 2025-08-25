import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch latest snapshot directly from GitHub raw
        const res = await fetch("https://raw.githubusercontent.com/YOUR_USERNAME/vercel-data-store/main/snapshot.json");
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Error fetching snapshot:", err);
      }
    }
    fetchData();
  }, []);

  if (!data) return <p>Loading…</p>;

  return (
    <div>
      <h1>Snapshot Viewer</h1>
      <pre>{JSON.stringify(data.slice(0, 10), null, 2)}</pre>
    </div>
  );
}
