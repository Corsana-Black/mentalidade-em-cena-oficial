import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, X, Loader2, Trash2, Pencil, Code } from "lucide-react";
import { toast } from "sonner";
import { supabase, ADMIN_EMAIL } from "@/lib/supabase";

const CATEGORIES = ["Vendas", "Liderança", "Estratégia", "Comportamento", "Inovação", "Resiliência"];

const Admin = () => {
  const { user, isAdmin, isLoading: authLoading } = useAuth();
  
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState(""); // NOVO CAMPO: Vídeo Hero
  const [content, setContent] = useState("");
  const [amazonUrl, setAmazonUrl] = useState("");
  const [streamingUrl, setStreamingUrl] = useState("");
  const [ebookUrl, setEbookUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const [articles, setArticles] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const navigate = useNavigate();

  const fetchArticles = async () => {
    const { data, error } = await supabase.from('articles').select('*').order('created_at', { ascending: false });
    if (!error && data) {
      setArticles(data);
    }
  };

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/auth", { replace: true });
    } else if (user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase() && !isAdmin) {
      toast.error("Acesso Restrito. Nível de permissão insuficiente.", {
        style: { background: "#ef4444", color: "white", border: "none" },
      });
      navigate("/", { replace: true });
    } else {
      fetchArticles();
    }
  }, [user, navigate, authLoading]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate('/');
    });
  }, [navigate]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-[#09090b]">
        <div className="w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || (user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase() && !isAdmin)) {
    return null;
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm("Tem certeza que deseja excluir este artigo?")) return;
    
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("Acesso negado. Sessão inválida ou expirada.");
      return;
    }

    try {
      const { error } = await supabase.from('articles').delete().eq('id', id);
      if (error) throw error;
      toast.success("Artigo excluído com sucesso.");
      fetchArticles();
    } catch (error: any) {
      toast.error("Erro ao excluir artigo.");
    }
  };

  const handleEdit = (article: any) => {
    setEditingId(article.id);
    setTitle(article.title);
    setCategory(article.category);
    setImageUrl(article.image_url);
    setVideoUrl(article.video_url || ""); // Carrega o vídeo ao editar
    setContent(article.content);
    setAmazonUrl(article.amazon_url || "");
    setStreamingUrl(article.streaming_url || "");
    setEbookUrl(article.ebook_url || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setCategory("");
    setImageUrl("");
    setVideoUrl(""); // Limpa o vídeo
    setContent("");
    setAmazonUrl("");
    setStreamingUrl("");
    setEbookUrl("");
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("Acesso negado. Sessão inválida ou expirada.");
      return;
    }

    try {
      setIsUploadingImage(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('capas-artigos')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('capas-artigos')
        .getPublicUrl(fileName);

      setImageUrl(data.publicUrl);
      toast.success("Capa enviada com sucesso!");
    } catch (error: any) {
      toast.error(error.message || "Erro ao fazer upload da imagem.");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !category || !content) {
      toast.error("Preencha todos os campos obrigatórios.");
      return;
    }

    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("Acesso negado. Sessão inválida ou expirada.");
      return;
    }

    setIsLoading(true);

    const payload = {
      title,
      category,
      image_url: imageUrl || "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
      video_url: videoUrl || null, // Salva o link do vídeo hero
      content,
      amazon_url: amazonUrl || null,
      streaming_url: streamingUrl || null,
      ebook_url: ebookUrl || null,
    };

    try {
      if (editingId) {
        const { error } = await supabase.from('articles').update(payload).eq('id', editingId);
        if (error) throw error;
        toast.success("Artigo atualizado com sucesso!", {
          style: { background: '#10b981', color: 'white', border: 'none' },
        });
      } else {
        const { error } = await supabase.from('articles').insert([payload]);
        if (error) throw error;
        toast.success("Artigo publicado com sucesso!", {
          style: { background: '#10b981', color: 'white', border: 'none' },
        });
      }
      
      cancelEdit();
      fetchArticles();
      
    } catch (error: any) {
      toast.error(`Erro ao ${editingId ? 'atualizar' : 'publicar'}.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#09090b] text-neutral-900 dark:text-white transition-colors duration-300 ease-in-out pb-24">
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 text-center animate-fade-in">
            <h1 className="font-display text-4xl font-bold mb-4 text-neutral-900 dark:text-white">
              Painel do <span className="text-amber-600 dark:text-yellow-500">Diretor</span>
            </h1>
            <p className="text-neutral-500 dark:text-zinc-400">
              Gerencie a Vitrine Premium. Cole seu código HTML e crie experiências imersivas.
            </p>
          </div>

          <Card className="bg-white dark:bg-[#0a0a0a] border-neutral-200 dark:border-[#222] shadow-xl relative z-10">
            <CardHeader className="border-b border-neutral-100 dark:border-white/5 pb-6 bg-neutral-50/50 dark:bg-[#111]/50">
              <CardTitle className="text-xl font-display text-neutral-900 dark:text-white">
                {editingId ? "Editando Roteiro" : "Nova Publicação Cinematográfica"}
              </CardTitle>
              <CardDescription className="text-neutral-500 dark:text-zinc-400">
                Os dados serão sincronizados diretamente com o Supabase.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handlePublish} className="flex flex-col gap-8">
                
                {/* INFORMAÇÕES BÁSICAS */}
                <div className="space-y-6">
                  <h3 className="text-sm font-bold tracking-widest uppercase text-amber-600 dark:text-yellow-500">1. Informações Básicas</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="title" className="text-neutral-700 dark:text-zinc-300">Título Obra/Artigo <span className="text-red-500">*</span></Label>
                      <Input
                        id="title"
                        placeholder="Ex: O Lobo de Wall Street: Mestria..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="bg-neutral-50 dark:bg-[#111] border-neutral-200 dark:border-[#333]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-neutral-700 dark:text-zinc-300">Tema Estratégico <span className="text-red-500">*</span></Label>
                      <Select value={category} onValueChange={setCategory} required>
                        <SelectTrigger className="bg-neutral-50 dark:bg-[#111] border-neutral-200 dark:border-[#333]">
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* MÍDIA PRINCIPAL (HERO) */}
                <div className="space-y-6 pt-6 border-t border-neutral-100 dark:border-[#222]">
                  <h3 className="text-sm font-bold tracking-widest uppercase text-amber-600 dark:text-yellow-500">2. Mídia de Abertura (Hero)</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-neutral-700 dark:text-zinc-300">Capa do Artigo (Upload) <span className="text-red-500">*</span></Label>
                      {isUploadingImage ? (
                        <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg border-amber-500/50 bg-amber-50/10 h-[160px]">
                          <Loader2 className="h-8 w-8 text-amber-500 animate-spin mb-2" />
                          <span className="text-sm text-neutral-500">Carregando...</span>
                        </div>
                      ) : imageUrl ? (
                        <div className="relative rounded-lg overflow-hidden border border-neutral-200 dark:border-[#333] group h-[160px]">
                          <img src={imageUrl} alt="Capa" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Button type="button" variant="destructive" size="sm" onClick={() => setImageUrl("")}><X className="h-4 w-4 mr-2" /> Remover</Button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg border-neutral-300 dark:border-[#444] bg-neutral-50 dark:bg-[#111] hover:border-amber-500/50 cursor-pointer relative h-[160px] transition-colors">
                          <Input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                          <UploadCloud className="h-8 w-8 text-neutral-400 mb-2" />
                          <span className="text-sm text-neutral-600 dark:text-zinc-300">Arrastar Imagem Estática</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 flex flex-col justify-center">
                      <Label htmlFor="videoUrl" className="text-neutral-700 dark:text-zinc-300">Vídeo Cinematográfico (Link MP4)</Label>
                      <p className="text-xs text-neutral-500 dark:text-zinc-400 mb-2">Se preenchido, o vídeo substituirá a imagem no topo do artigo.</p>
                      <Input
                        id="videoUrl"
                        type="url"
                        placeholder="Link do vídeo no Supabase Storage..."
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        className="bg-neutral-50 dark:bg-[#111] border-neutral-200 dark:border-[#333]"
                      />
                    </div>
                  </div>
                </div>

                {/* CONTEÚDO HTML DIRETO */}
                <div className="space-y-3 pt-6 border-t border-neutral-100 dark:border-[#222]">
                  <div className="flex items-center gap-2 mb-2">
                    <Code className="h-5 w-5 text-amber-600 dark:text-yellow-500" />
                    <h3 className="text-sm font-bold tracking-widest uppercase text-amber-600 dark:text-yellow-500">3. Roteiro (Código Fonte)</h3>
                  </div>
                  <Label htmlFor="content" className="text-neutral-700 dark:text-zinc-300 mb-2 block">
                    Cole o código HTML estruturado aqui. Ele não será convertido em texto.
                  </Label>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                    className="min-h-[400px] font-mono text-sm leading-relaxed bg-neutral-900 text-green-400 border-[#333] focus:border-amber-500 resize-y p-4 rounded-xl"
                    placeholder="<p>Seu texto principal aqui...</p>&#10;&#10;<div class='prose-video-container'>&#10;  <video src='...' autoplay loop muted playsinline></video>&#10;  <div class='prose-video-fog'></div>&#10;</div>"
                  />
                </div>

                {/* MONETIZAÇÃO */}
                <div className="pt-6 border-t border-neutral-100 dark:border-[#222]">
                  <h3 className="text-sm font-bold tracking-widest uppercase text-amber-600 dark:text-yellow-500 mb-6">4. Monetização Contextual</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-neutral-700 dark:text-zinc-300">Link Amazon</Label>
                      <Input value={amazonUrl} onChange={(e) => setAmazonUrl(e.target.value)} className="bg-neutral-50 dark:bg-[#111] border-neutral-200 dark:border-[#333]" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-neutral-700 dark:text-zinc-300">Link Streaming</Label>
                      <Input value={streamingUrl} onChange={(e) => setStreamingUrl(e.target.value)} className="bg-neutral-50 dark:bg-[#111] border-neutral-200 dark:border-[#333]" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-neutral-700 dark:text-zinc-300">Link E-book VIP</Label>
                      <Input value={ebookUrl} onChange={(e) => setEbookUrl(e.target.value)} className="bg-neutral-50 dark:bg-[#111] border-neutral-200 dark:border-[#333]" />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button type="submit" disabled={isLoading} className="flex-1 h-14 text-lg bg-amber-600 dark:bg-yellow-500 text-white dark:text-black font-bold shadow-lg">
                    {isLoading ? "Processando..." : (editingId ? "Atualizar Roteiro" : "Publicar na Vitrine")}
                  </Button>
                  {editingId && (
                    <Button type="button" onClick={cancelEdit} variant="outline" className="h-14 px-8 border-neutral-200 dark:border-[#333]">
                      Cancelar
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          {/* LISTAGEM - OMITIDA PARA BREVIDADE NESTA MENSAGEM, MAS MANTIDA INTACTA */}
          <div className="mt-16 animate-fade-in">
            <h2 className="font-display text-2xl font-bold mb-6 text-neutral-900 dark:text-white border-b border-neutral-200 dark:border-[#222] pb-4">
              Artigos Publicados
            </h2>
            <div className="grid gap-4">
              {articles.map((article) => (
                <div key={article.id} className="flex items-center justify-between p-4 bg-white dark:bg-[#0a0a0a] rounded-lg border border-neutral-200 dark:border-[#222]">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-24 bg-[#111] rounded overflow-hidden">
                      <img src={article.image_url} alt={article.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold">{article.title}</h3>
                      <p className="text-xs text-neutral-500">{article.category} • {article.views || 0} views</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(article)}><Pencil className="h-4 w-4 mr-2" /> Editar</Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(article.id)} className="text-red-500"><Trash2 className="h-4 w-4 mr-2" /> Excluir</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Admin;