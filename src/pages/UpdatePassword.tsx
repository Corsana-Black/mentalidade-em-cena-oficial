import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

const UpdatePassword = () => {
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || password.length < 6) {
      toast.error("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      
      toast.success("Senha atualizada com sucesso!");
      navigate("/auth");
    } catch (error: any) {
      toast.error(error.message || "Erro ao atualizar senha.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#09090b] text-neutral-900 dark:text-white transition-colors duration-500 ease-in-out">
      <Header />
      <div className="container mx-auto flex items-center justify-center px-4 py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[600px] h-[400px] bg-yellow-500/10 blur-[100px] rounded-full pointer-events-none" />

        <Card className="w-full max-w-md bg-white dark:bg-[#0a0a0a] border-neutral-200 dark:border-[#222] shadow-[0_0_40px_rgba(234,179,8,0.05)] relative z-10 transition-colors duration-500">
          <CardHeader className="text-center pb-4">
            <CardTitle className="font-display text-3xl font-bold text-neutral-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-yellow-500 dark:via-white dark:to-yellow-500 transition-colors duration-500">
              Nova Senha
            </CardTitle>
            <CardDescription className="text-neutral-500 dark:text-zinc-400">
              Digite e confirme sua nova chave de acesso.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <div className="space-y-2">
                <Label htmlFor="new-password" className="text-neutral-700 dark:text-zinc-300">Nova Senha</Label>
                <Input
                  id="new-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-neutral-50 dark:bg-[#111] border-neutral-200 dark:border-[#333] text-neutral-900 dark:text-white focus:border-yellow-500/50 focus:ring-yellow-500/20 transition-colors duration-500"
                />
              </div>
              <Button type="submit" className="w-full bg-yellow-500 text-black hover:bg-yellow-400 font-bold tracking-wide mt-2 shadow-[0_0_15px_rgba(234,179,8,0.2)] hover:shadow-[0_0_25px_rgba(234,179,8,0.4)] transition-all" disabled={isLoading}>
                {isLoading ? "Salvando..." : "Salvar Nova Senha"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UpdatePassword;
