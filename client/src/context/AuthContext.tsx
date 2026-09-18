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
  signUp:(username:string, email:string, password:string) => Promise<AuthResult>;
  signIn:(email:string, password:string) => Promise<AuthResult>;
  signOut:() => Promise<AuthResult>
  user: null | AuthCheckType

};

type AuthCheckType = {
  isLoggedIn: boolean
  username: string
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider = ({ children }: AuthContextProps) => {
  const [data, setData] = useState<[]>([]);
  const [user, setUser] = useState<null | AuthCheckType>(null);

  useEffect((): void => {
    const getRestaurantsApi = async () => {
      const data = await getRestaurants();
      setData(data);
    const username = await checkAuth()
    if(username) {
      setUser({
        isLoggedIn: true,
        username: String(username)
      })
    }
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

   const checkAuth = async ():Promise<boolean | string>  =>  {
    try {
      const res = await fetch('http://localhost:8000/api/auth/me', {
      credentials: "include",
      })

      if(!res.ok) {
        console.warn('unexpected result', res.status)
        return false
      }

      const user: AuthCheckType = await res.json()
      if (!user.isLoggedIn) {
        return false
      }

      setUser(user)
      return user.username
    
    } catch(error) {
      if (error instanceof Error) {
        console.log(error, 'auth check failed')
      }
      return false 
    }
  }


  const signUp = async (username: string, email: string, password: string): Promise<AuthResult> => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/register", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: "include",
        body: JSON.stringify({ username, email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        return { success: false, error: data.error };
      }

      await checkAuth();
      return { success: true};
    } catch (error) {
      console.log("error signing user up", error);
      return { success: false, error: 'network error'}
    }
  };

  const signIn = async (email:string, password:string):Promise<AuthResult> => {
    try{
      const res = await fetch("http://localhost:8000/api/auth/login", {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        credentials: "include", 
        body: JSON.stringify({email, password})
      })

      const data = await res.json();

      if(!res.ok) {
        return { success: false, error: data.error};
      }
      await checkAuth();
      return { success: true } 
    } catch(error) {
      console.log("error signing in", error);
      return { success: false, error: 'network error'}
    }
  }


  const signOut = async (): Promise<AuthResult> => {
    try {
      const res = await fetch("http://localhost:8000/api/auth/logout", {
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || 'logout failed' };
      }

      setUser(null);
      return { success: true };
    } catch (error) {
      console.log("error signing out", error);
      return { success: false, error: 'network error' };
    }
  }



  return (
    <AuthContext.Provider
      value={{
        photos,
        torontoRestaurants,
        guelphRestaurants,
        northYorkRestaurants,
        signUp,
        signIn,
        signOut,
        user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType | null => {
  return useContext(AuthContext);
};
