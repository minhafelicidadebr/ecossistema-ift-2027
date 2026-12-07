import { useContext } from "react";
import { AuthContext } from "@nr1/hooks/authContext";

export const useAuth = () => useContext(AuthContext);
