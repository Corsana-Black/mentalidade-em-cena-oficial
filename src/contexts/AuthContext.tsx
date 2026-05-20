import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Session, User } from "@supabase/supabase-js";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  signOut: () => Promise<void>;
  isLoading: boolean;
  role: string | null;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  signOut: async () => {},
  isLoading: true,
  role: null,
  isAdmin: false,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);

  const syncProfile = async (currentUser: User) => {
    try {
      // 1. Busca o perfil na tabela 'profiles' do Supabase
      const { data: profile, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', currentUser.id)
        .maybeSingle();

      if (fetchError) {
        console.error("Erro ao obter perfil do Supabase:", fetchError);
      }

      const isEmailAdmin = currentUser.email?.toLowerCase() === 'edsoncorsana@gmail.com';

      if (profile) {
        const userRole = (profile as any).role || null;
        setRole(userRole);
        
        // Define admin se a role for 'admin' ou se for o e-mail privilegiado
        const isUserAdmin = userRole === 'admin' || isEmailAdmin;
        setIsAdmin(isUserAdmin);
        
        // Sincroniza a role 'admin' no banco para o edsoncorsana@gmail.com se ela estiver desalinhada
        if (isEmailAdmin && userRole !== 'admin') {
          try {
            await supabase
              .from('profiles')
              .update({ role: 'admin' } as any)
              .eq('id', currentUser.id);
          } catch (e) {
            console.warn("Falha silenciosa ao sincronizar privilégios de administrador:", e);
          }
        }
      } else {
        // Caso o usuário não tenha perfil (ex: primeiro login via Google OAuth)
        const nickname = currentUser.user_metadata?.full_name || 
                         currentUser.user_metadata?.name ||
                         currentUser.email?.split('@')[0] || 
                         "Membro VIP";
                         
        const defaultRole = isEmailAdmin ? 'admin' : 'member';
        
        const newProfile = {
          id: currentUser.id,
          nickname: nickname,
          role: defaultRole
        };
        
        const { error: insertError } = await supabase
          .from('profiles')
          .insert([newProfile as any]);
          
        if (insertError) {
          console.error("Erro ao criar perfil automático para login social:", insertError);
        }
        
        setRole(defaultRole);
        setIsAdmin(isEmailAdmin);
      }
    } catch (err) {
      console.error("Erro ao processar sincronização com a tabela profiles:", err);
      // Fallback de contingência baseado no e-mail
      const isEmailAdmin = currentUser.email?.toLowerCase() === 'edsoncorsana@gmail.com';
      setRole(isEmailAdmin ? 'admin' : 'member');
      setIsAdmin(isEmailAdmin);
    }
  };

  useEffect(() => {
    const handleUserChange = async (currentSession: Session | null) => {
      setSession(currentSession);
      const currentUser = currentSession?.user ?? null;
      setUser(currentUser);
      
      if (currentUser) {
        await syncProfile(currentUser);
      } else {
        setRole(null);
        setIsAdmin(false);
      }
      setIsLoading(false);
    };

    const fetchSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        await handleUserChange(session);
      } catch (error) {
        console.error("Erro ao recuperar sessão inicial:", error);
        setIsLoading(false);
      }
    };

    fetchSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        await handleUserChange(session);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ session, user, signOut, isLoading, role, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};
