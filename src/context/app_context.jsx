import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const Appcontext = createContext();

export const useApp = () => {
  return useContext(Appcontext);
};

export default function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const value = {
    user,
    loading,
  };
  return <Appcontext.Provider value={value}>{children}</Appcontext.Provider>;
}
