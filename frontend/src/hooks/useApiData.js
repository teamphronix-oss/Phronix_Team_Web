import { useEffect, useState } from "react";
import siteConfig from "../data/siteConfig";

// Sections that need the same data share one request.
const requests = new Map();

function load(path) {
  if (!requests.has(path)) {
    const request = fetch(`${siteConfig.apiBaseUrl}${path}`).then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
      return res.json();
    });
    // Try again next time if it failed.
    request.catch(() => requests.delete(path));
    requests.set(path, request);
  }
  return requests.get(path);
}

// Returns null until the data arrives, and stays null if it cannot be loaded.
export default function useApiData(path) {
  const [data, setData] = useState(null);

  useEffect(() => {
    let isCurrent = true;
    load(path)
      .then((result) => isCurrent && setData(result))
      .catch((err) => console.error(err));
    return () => {
      isCurrent = false;
    };
  }, [path]);

  return data;
}
