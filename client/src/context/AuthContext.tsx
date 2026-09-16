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

type AuthResult = {
 success: boolean,
 error?: string,
}


export type AuthContextType = {
  photos: string[];
  torontoRestaurants: Photo[];
  guelphRestaurants: Photo[];
  northYorkRestaurants: Photo[];
  signUp:(email:string, password:string) => Promise<AuthResult>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider = ({ children }: AuthContextProps) => {
  const [data, setData] = useState<[]>([]);
  const [user, setUser] = useState(null);

  useEffect((): void => {
    const getRestaurantsApi = async () => {
      const data = await getRestaurants();
      setData(data);
    };
    getRestaurantsApi();
  }, []);

  const photos: string[] = data.map((p: Photo) => p.image.slice(6));
  const torontoRestaurants: Photo[] = data.filter(
    (r: Photo) => r.location === "Toronto",
  );
  const guelphRestaurants: Photo[] = data.filter(
    (r: Photo) => r.location === "Guelph",
  );
  const northYorkRestaurants: Photo[] = data.filter(
    (r: Photo) => r.location === "North York",
  );

  const signUp = async (email: string, password: string): Promise<AuthResult> => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/register", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        return { success: false, error: data.error };
      }

      const data = await res.json();
      console.log(data)
      setUser(data.user);
      return { success: true};
    } catch (error) {
      console.log("error signing user up", error);
      return { success: false, error: 'network error'}
    }
  };

  return (
    <AuthContext.Provider
      value={{
        photos,
        torontoRestaurants,
        guelphRestaurants,
        northYorkRestaurants,
        signUp
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType | null => {
  return useContext(AuthContext);
};
