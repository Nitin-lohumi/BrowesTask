import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import API from "../utils/api";
import { useAuthStore } from "../store/authStore";
import useSocket from "./useSocket";

function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, logout, setLoading } = useAuthStore();
  useSocket();
  
  const authQuery = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await API.get("/me");
      return res.data;
    },
    retry: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    setLoading(authQuery.isPending);

    if (authQuery.isSuccess) {
      setUser(authQuery.data.user);
    }

    if (authQuery.isError) {
      logout();
    }
  }, [authQuery.status]);

  return children;
}

export default AuthProvider;
