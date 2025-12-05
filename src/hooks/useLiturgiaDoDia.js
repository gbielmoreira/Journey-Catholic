import { useState, useEffect } from "react";
import { getLiturgiaDoDia } from "../services/liturgiaService";

export default function useLiturgiaDoDia() {
  const [liturgia, setLiturgia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchLiturgia() {
      setLoading(true);
      setError(null);
      try {
        const data = await getLiturgiaDoDia();
        setLiturgia(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchLiturgia();
  }, []);

  return { liturgia, loading, error };
}
