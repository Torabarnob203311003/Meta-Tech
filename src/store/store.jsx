import { useEffect, useState, useCallback } from "react";
import { getHomeData } from "../services/api";
import { HomeDataContext } from "./homeDataContext";

export const HomeDataProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | success | error

  const fetchData = useCallback(async () => {
    setStatus("loading");
    try {
      const result = await getHomeData();
      setData(result);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const value = { data, status, retry: fetchData };

  return (
    <HomeDataContext.Provider value={value}>
      {children}
    </HomeDataContext.Provider>
  );
};
