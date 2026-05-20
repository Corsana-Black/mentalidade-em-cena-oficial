import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

const timeoutPromise = (ms: number) =>
  new Promise((_, reject) =>
    setTimeout(() => reject(new Error("A conexão VIP expirou. Verifique sua conexão de rede e tente novamente.")), ms)
  );

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgot, setIsForgot] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) throw error;
    } catch (error: any) {
      console.error("Erro completo durante login do Google OAuth:", error);
      toast.error(error.message || "Erro ao conectar com a conta do Google.");
      setIsLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return; // Idempotência rigorosa
    setIsLoading(true);
    
    try {
      if (isLogin) {
        // Envolve a chamada do Supabase com proteção de timeout de 12 segundos
        const { error } = await Promise.race([
          supabase.auth.signInWithPassword({ email, password }),
          timeoutPromise(12000)
        ]) as any;

        if (error) throw error;
        toast.success("Bem-vindo de volta à biblioteca premium!");
        navigate("/");
      } else {
        if (!nickname) {
          toast.error("Por favor, preencha o apelido.");
          setIsLoading(false);
          return;
        }
        
        // Envolve a chamada do Supabase com proteção de timeout de 12 segundos
        const { data, error } = await Promise.race([
          supabase.auth.signUp({ email, password }),
          timeoutPromise(12000)
        ]) as any;

        if (error) throw error;
        
        if (data?.user) {
          const { error: profileError } = await supabase.from('profiles').insert([
            { id: data.user.id, nickname }
          ]);
          
          if (profileError) {
            console.error("Erro ao criar perfil:", profileError);
          }
        }
        
        toast.success("Cadastro realizado com sucesso!");
        navigate("/");
      }
    } catch (error: any) {
      console.error("Erro completo durante a autenticação Supabase:", error);
      
      let userFriendlyMessage = error.message || "Erro durante a autenticação VIP.";
      
      // Tratamento refinado de erros comuns do Supabase
      if (
        error.message === "Invalid login credentials" || 
        error.status === 400 || 
        (error.message && error.message.toLowerCase().includes("invalid"))
      ) {
        userFriendlyMessage = "Acesso Negado. Credenciais VIP inválidas ou não registradas.";
      } else if (error.message && error.message.toLowerCase().includes("email not confirmed")) {
        userFriendlyMessage = "Seu e-mail VIP ainda não foi confirmado. Por favor, verifique sua caixa de entrada.";
      }
      
      toast.error(userFriendlyMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return; // Idempotência rigorosa
    if (!email) {
      toast.error("Por favor, preencha o campo de e-mail.");
      return;
    }
    setIsLoading(true);
    try {
      // Envolve a chamada do Supabase com proteção de timeout de 12 segundos
      const { error } = await Promise.race([
        supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth`,
        }),
        timeoutPromise(12000)
      ]) as any;

      if (error) throw error;
      toast.success("E-mail de recuperação enviado com sucesso!");
      setIsForgot(false);
    } catch (error: any) {
      console.error("Erro ao recuperar senha no Supabase:", error);
      toast.error(error.message || "Erro ao recuperar senha.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-[#0D0D12] text-[#FAF8F5] transition-colors duration-300 ease-in-out relative overflow-hidden">
      {/* Noise Texture */}
      <svg className="pointer-events-none fixed isolate z-50 opacity-[0.04] mix-blend-soft-light" width="100%" height="100%">
        <filter id="pedestal-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#pedestal-noise)" />
      </svg>
      <Header />
      <div className="container mx-auto flex items-center justify-center px-4 py-24 relative z-10 min-h-[calc(100vh-80px)]">

        <Card className="w-full max-w-md bg-[#111118] border border-[#C9A84C]/10 rounded-[2.5rem] shadow-2xl relative transition-all duration-500 overflow-hidden">
          {/* Subtle top edge highlight */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />
          
          <CardHeader className="text-center pb-6 pt-10">
            <CardTitle className="font-display text-3xl font-bold text-[#FAF8F5] mb-2 tracking-wide">
              {isForgot ? "Recuperar Senha" : (isLogin ? "Acesso VIP" : "Tornar-se Membro")}
            </CardTitle>
            <CardDescription className="text-zinc-400 font-medium">
              {isForgot 
                ? "Insira seu e-mail para receber as instruções"
                : (isLogin ? "Entre para decodificar o conhecimento restrito" : "A chave para os bastidores das mentes milionárias")
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isForgot ? (
              <form onSubmit={handleResetPassword} className="flex flex-col gap-4" autoComplete="off">
                <div className="space-y-3 text-left">
                  <Label htmlFor="email-forgot" className="text-zinc-300 font-medium ml-1">E-mail VIP</Label>
                  <Input
                    id="email-forgot"
                    type="email"
                    placeholder="ceo@empresa.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="username"
                    className="h-12 rounded-2xl bg-[#0D0D12] border border-[#222] text-white focus:border-[#C9A84C]/50 focus:ring-1 focus:ring-[#C9A84C]/20 transition-all duration-300 px-4"
                  />
                </div>
                <Button type="submit" className="w-full h-12 rounded-2xl bg-[#C9A84C] text-[#0D0D12] hover:bg-[#b0923e] font-bold tracking-wide mt-4 shadow-[0_4px_20px_rgba(201,168,76,0.15)] transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.02] disabled:opacity-70 disabled:pointer-events-none" disabled={isLoading}>
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-[#0D0D12] border-t-transparent rounded-full animate-spin" />
                      Processando...
                    </span>
                  ) : "Enviar instruções"}
                </Button>
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setIsForgot(false)}
                    className="text-sm text-neutral-500 dark:text-zinc-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    Voltar para o login
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleAuth} className="flex flex-col gap-4" autoComplete="off">
              {!isLogin && (
                <div className="space-y-3 text-left">
                  <Label htmlFor="nickname" className="text-zinc-300 font-medium ml-1">Apelido (Identidade na Irmandade) <span className="text-[#C9A84C]">*</span></Label>
                  <Input
                    id="nickname"
                    type="text"
                    placeholder="Ex: Corsana"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    required={!isLogin}
                    autoComplete="off"
                    className="h-12 rounded-2xl bg-[#0D0D12] border border-[#C9A84C]/30 text-white focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C]/30 transition-all duration-300 px-4 placeholder:text-zinc-600"
                  />
                </div>
              )}
              <div className="space-y-3 text-left">
                <Label htmlFor="email" className="text-zinc-300 font-medium ml-1">E-mail <span className="text-[#C9A84C]">*</span></Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="ceo@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                  className="h-12 rounded-2xl bg-[#0D0D12] border border-[#222] text-white focus:border-[#C9A84C]/50 focus:ring-1 focus:ring-[#C9A84C]/20 transition-all duration-300 px-4"
                />
              </div>
              <div className="space-y-3 text-left">
                <Label htmlFor="password" className="text-zinc-300 font-medium ml-1">Senha <span className="text-[#C9A84C]">*</span></Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  className="h-12 rounded-2xl bg-[#0D0D12] border border-[#222] text-white focus:border-[#C9A84C]/50 focus:ring-1 focus:ring-[#C9A84C]/20 transition-all duration-300 px-4"
                />
              </div>
              <Button type="submit" className="w-full h-12 rounded-2xl bg-[#C9A84C] text-[#0D0D12] hover:bg-[#b0923e] font-bold tracking-wide mt-4 shadow-[0_4px_20px_rgba(201,168,76,0.15)] transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.02] disabled:opacity-70 disabled:pointer-events-none" disabled={isLoading}>
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#0D0D12] border-t-transparent rounded-full animate-spin" />
                    Processando...
                  </span>
                ) : (isLogin ? "Entrar" : "Cadastrar")}
              </Button>
              
              <div className="relative my-2 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/5"></div>
                </div>
                <span className="relative bg-[#111118] px-4 text-[10px] font-bold tracking-wider text-zinc-500 uppercase">
                  Ou decodifique com
                </span>
              </div>

              <Button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full h-12 rounded-2xl bg-transparent hover:bg-white/[0.02] border border-[#C9A84C]/20 hover:border-[#C9A84C]/50 text-[#FAF8F5] font-bold tracking-wide shadow-lg transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] flex items-center justify-center gap-3 disabled:opacity-50 disabled:pointer-events-none"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Entrar com o Google
              </Button>

              {isLogin && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setIsForgot(true)}
                    className="text-xs text-zinc-500 hover:text-[#C9A84C] transition-colors"
                  >
                    Esqueci minha senha
                  </button>
                </div>
              )}
            </form>
            )}

            {!isForgot && (
              <div className="mt-8 text-center text-sm text-zinc-400">
                {isLogin ? "Ainda não é membro da irmandade?" : "Já possui as chaves?"}{" "}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="font-bold text-[#C9A84C] hover:text-[#b0923e] hover:underline underline-offset-4 transition-colors"
                >
                  {isLogin ? "Aplicar agora" : "Acessar portal"}
                </button>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-white/5 text-center">
              <a href="#" className="text-xs text-zinc-600 hover:text-[#C9A84C] transition-colors">
                Suporte VIP
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
