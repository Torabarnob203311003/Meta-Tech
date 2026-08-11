import { useContext } from "react";
import { HomeDataContext } from "../store/homeDataContext";

// Hook that reads the shared home-page data from the React context.
export const useHomeData = () => {
  const context = useContext(HomeDataContext);
  if (!context) {
    throw new Error("useHomeData must be used within a HomeDataProvider");
  }
  return context;
};