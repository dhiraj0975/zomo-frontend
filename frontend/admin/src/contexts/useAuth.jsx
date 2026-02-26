// Libraries
import { useContext } from "react";

// Hook
import { AuthContext } from "@/contexts/JWTContext";

const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) throw new Error("Auth context must be use inside AuthProvider");

  return context;
};

export default useAuth;
