import {
  createContext,
  useContext,
  type ReactNode,
  useEffect,
  useState,
} from "react";
import { getRestaurants } from "../api";

type AuthContextProps = {
  children: ReactNode;
};

export type Photo = {
  id: number;
  location: string;
  restaurants: string;
  image: string;
  description: string;
};

export type AuthContextType = {
  photos: string[]
  torontoRestaurants: Photo[]
  guelphRestaurants: Photo[]
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider = ({ children }: AuthContextProps) => {
  const [data, setData] = useState<[]>([]);

  useEffect((): void => {
    const getRestaurantsApi = async () => {
     const data = await getRestaurants() 
     setData(data)
    }
    getRestaurantsApi()
  }, []);

  const photos: string[] = data.map((p: Photo) => p.image.slice(6));
  const torontoRestaurants:Photo[] = data.filter(
    (r: Photo) => r.location === "Toronto",
  );
  const guelphRestaurants:Photo[] = data.filter(
    (r: Photo) => r.location === "Guelph"
  )

  return (
    <AuthContext.Provider value={{ photos, torontoRestaurants, guelphRestaurants }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType | null => {
  return useContext(AuthContext);
};
