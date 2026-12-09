import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart3, Building2, Camera, ChevronDown, ChevronRight, CircleHelp,
  ClipboardList, Eye, Home, LayoutDashboard, LogOut, MapPin, Menu,
  MessageSquare, Plus, Search, Settings, ShieldCheck, SlidersHorizontal,
  Users, X,
} from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Painel de controle | Imóveis de Boa" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});

type Section = "overview" | "listings" | "new" | "leads" | "locations" | "settings";

const navigation: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Visão geral", icon: LayoutDashboard },
  { id: "listings", label: "Meus anúncios", icon: Building2 },
  { id: "new", label: "Novo anúncio", icon: Plus },
  { id: "leads", label: "Interessados", icon: Users },
  { id: "locations", label: "Municípios e bairros", icon: MapPin },
  { id: "settings", label: "Configurações", icon: Settings },
];

type AuthState = "checking" | "signedOut" | "notAdmin" | "admin";

function AdminDashboard() {
  const [authState, setAuthState] = useState<AuthState>("checking");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");

  async function verifyAdmin(userId: string, userEmail?: string) {
    const { data, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

    if (profileError) {
      setError("Não foi possível verificar sua permissão. Confira as políticas do banco e tente novamente.");
      setAuthState("signedOut");
      return;
    }
    if (data?.role !== "admin") {
      setAdminEmail(userEmail ?? "");
      setAuthState("notAdmin");
      return;
    }
    setAdminEmail(userEmail ?? "");
    setAuthState("admin");
  }

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(async ({ data, error: sessionError }) => {
      if (!active) return;
      if (sessionError || !data.session) {
        setAuthState("signedOut");
        return;
      }
      await verifyAdmin(data.session.user.id, data.session.user.email);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (!session) {
        setAuthState("signedOut");
        setAdminEmail("");
      } else {
        // Defer the profile lookup to avoid running Supabase queries inside the auth callback.
        window.setTimeout(() => {
          if (active) void verifyAdmin(session.user.id, session.user.email);
        }, 0);
      }
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (loginError || !data.user) {
      setError("E-mail ou senha inválidos. Confira os dados e tente novamente.");
      setBusy(false);
      return;
    }
    await verifyAdmin(data.user.id, data.user.email);
    setBusy(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setAuthState("signedOut");
    setPassword("");
  }

  if (authState === "checking") {
    return <div className="grid min-h-screen place-items-center bg-[#f4f6fa] text-sm text-slate-500">Verificando acesso administrativo...</div>;
  }

  if (authState === "signedOut" || authState === "notAdmin") {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f4f6fa] px-4 py-10">
        <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-9">
          <a href="/" className="mb-8 flex justify-center" aria-label="Voltar ao site">
            <img src="/images/logo-imoveis-de-boa.svg" alt="Imóveis de Boa" className="h-14 max-w-[220px] object-contain" />
          </a>
          <div className="mb-6 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#f7f1e5] text-[#a77b25]"><ShieldCheck size={23} /></span>
            <h1 className="mt-4 text-2xl font-bold text-[#14213a]">Acesso administrativo</h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">Entre com seu e-mail e senha para gerenciar os imóveis da Imóveis de Boa.</p>
          </div>
          {authState === "notAdmin" ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              Sua conta foi autenticada, mas ainda não possui permissão de administrador. Peça a liberação do perfil administrador no banco de dados.
              <button onClick={handleLogout} className="mt-3 block text-sm font-semibold underline">Sair desta conta</button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-slate-600">E-mail</span>
                <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="seuemail@exemplo.com" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#c99b3c] focus:ring-2 focus:ring-[#c99b3c]/15" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-slate-600">Senha</span>
                <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Sua senha" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#c99b3c] focus:ring-2 focus:ring-[#c99b3c]/15" />
              </label>
              {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              <button type="submit" disabled={busy} className="w-full rounded-xl bg-[#c99b3c] px-5 py-3.5 text-sm font-semibold text-[#14213a] transition hover:bg-[#d7ad55] disabled:cursor-not-allowed disabled:opacity-60">{busy ? "Verificando..." : "Entrar no painel"}</button>
            </form>
          )}
          <a href="/" className="mt-6 block text-center text-xs font-medium text-slate-400 hover:text-slate-600">Voltar ao site</a>
        </section>
      </main>
    );
  }

  return <DashboardContent adminEmail={adminEmail} onLogout={handleLogout} />;
}

function DashboardContent({ adminEmail, onLogout }: { adminEmail: string; onLogout: () => void }) {
  const [section, setSection] = useState<Section>("overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");

  function selectSection(next: Section) {
    setSection(next);
    setMobileMenu(false);
    setNotice("");
  }

  return (
    <main className="min-h-screen bg-[#f4f6fa] text-slate-800">
      <div className="flex min-h-screen">
        <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#101d35] text-white transition-transform lg:static lg:translate-x-0 ${mobileMenu ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex h-24 items-center justify-between border-b border-white/10 px-7">
            <a href="/" aria-label="Ir para o site" className="block rounded-md bg-white/5 p-2">
              <img src="/images/logo-imoveis-de-boa.svg" alt="Imóveis de Boa" className="h-12 w-40 object-contain" />
            </a>
            <button className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden" onClick={() => setMobileMenu(false)} aria-label="Fechar menu"><X size={20} /></button>
          </div>
          <div className="px-6 pb-3 pt-7 text-[10px] font-semibold uppercase tracking-[.2em] text-slate-400">Menu principal</div>
          <nav className="flex-1 space-y-1 px-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button key={item.id} onClick={() => selectSection(item.id)} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${active ? "bg-[#c99b3c] font-semibold text-[#14213a] shadow-lg shadow-black/10" : "text-slate-300 hover:bg-white/8 hover:text-white"}`}>
                  <Icon size={18} strokeWidth={1.8} />
                  {item.label}
                  {item.id === "new" && <span className="ml-auto rounded-full bg-white/20 px-2 py-0.5 text-[10px]">+</span>}
                </button>
              );
            })}
          </nav>
          <div className="m-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#e4bd6b]"><ShieldCheck size={15} /> Área administrativa</div>
            <p className="text-xs leading-5 text-slate-400">Acesso protegido por autenticação e perfil administrador.</p>
          </div>
          <a href="/" className="flex items-center gap-3 border-t border-white/10 px-8 py-5 text-sm text-slate-300 hover:text-white"><LogOut size={17} /> Voltar ao site</a>
        </aside>

        {mobileMenu && <button className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" onClick={() => setMobileMenu(false)} aria-label="Fechar menu" />}

        <section className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-9">
            <div className="flex items-center gap-3">
              <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={() => setMobileMenu(true)} aria-label="Abrir menu"><Menu size={21} /></button>
              <div>
                <p className="text-xs text-slate-400">Imóveis de Boa / Painel</p>
                <h1 className="text-base font-semibold text-[#14213a] md:text-lg">{navigation.find((item) => item.id === section)?.label}</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a href="/" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 sm:flex"><Eye size={15} /> Ver site</a>
              <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-[#14213a] text-xs font-bold text-[#e4bd6b]">IB</div>
                <div className="hidden sm:block"><p className="text-xs font-semibold text-slate-700">Administrador</p><p className="text-[10px] text-slate-400">Acesso de demonstração</p></div>
                <ChevronDown size={15} className="text-slate-400" />
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1440px] p-5 md:p-9">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div><p className="text-sm text-slate-500">Bem-vindo ao seu espaço de gestão.</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#14213a] md:text-3xl">{section === "overview" ? "Resumo do site" : navigation.find((item) => item.id === section)?.label}</h2></div>
              <button onClick={() => selectSection("new")} className="inline-flex items-center gap-2 rounded-xl bg-[#c99b3c] px-4 py-3 text-sm font-semibold text-[#14213a] shadow-sm transition hover:bg-[#d7ad55]"><Plus size={17} /> Cadastrar imóvel</button>
            </div>

            {notice && <div role="status" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{notice}</div>}

            {section === "overview" && <Overview onNavigate={selectSection} />}
            {section === "listings" && <Listings onNew={() => selectSection("new")} />}
            {section === "new" && <NewListing onSave={() => setNotice("Formulário demonstrativo: os dados ainda não foram gravados. Na próxima etapa vamos conectar o cadastro ao banco de dados.")} />}
            {section === "leads" && <Placeholder icon={Users} title="Interessados e contatos" description="Aqui ficará a gestão dos contatos recebidos pelos anúncios, com nome, telefone, imóvel de interesse e acompanhamento." />}
            {section === "locations" && <Placeholder icon={MapPin} title="Municípios e bairros" description="Cadastre e organize os municípios e bairros que aparecerão nos filtros de busca do site." />}
            {section === "settings" && <SettingsPanel />}
            <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-400"><span>Imóveis de Boa · Painel administrativo</span><span className="inline-flex items-center gap-1"><ShieldCheck size={13} /> Acesso administrativo protegido</span></footer>
          </div>
        </section>
      </div>
    </main>
  );
}

function Overview({ onNavigate }: { onNavigate: (section: Section) => void }) {
  const stats = [
    { label: "Anúncios cadastrados", value: "20", note: "Imóveis demonstrativos", icon: Building2 },
    { label: "Anúncios publicados", value: "20", note: "Visíveis na vitrine de teste", icon: Eye },
    { label: "Interessados", value: "—", note: "Aguardando integração", icon: Users },
    { label: "Municípios", value: "3", note: "Com bairros cadastrados", icon: MapPin },
  ];
  return <>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => { const Icon = stat.icon; return <article key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-xs font-medium text-slate-500">{stat.label}</span><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f7f1e5] text-[#b4872d]"><Icon size={19} /></span></div><p className="mt-4 text-3xl font-bold text-[#14213a]">{stat.value}</p><p className="mt-1 text-xs text-slate-400">{stat.note}</p></article>; })}
    </div>
    <div className="mt-6 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6"><div className="mb-5 flex items-center justify-between"><div><h3 className="font-semibold text-[#14213a]">Acesso rápido</h3><p className="mt-1 text-xs text-slate-400">Atalhos para as principais tarefas</p></div><SlidersHorizontal size={19} className="text-slate-400" /></div><div className="grid gap-3 sm:grid-cols-2">
        <QuickAction icon={Plus} title="Cadastrar imóvel" text="Adicionar um novo anúncio" onClick={() => onNavigate("new")} />
        <QuickAction icon={ClipboardList} title="Gerenciar anúncios" text="Consultar e organizar imóveis" onClick={() => onNavigate("listings")} />
        <QuickAction icon={Users} title="Interessados" text="Área futura de contatos e leads" onClick={() => onNavigate("leads")} />
        <QuickAction icon={Settings} title="Configurações" text="Ajustar dados e preferências" onClick={() => onNavigate("settings")} />
      </div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6"><div className="flex items-center gap-2"><BarChart3 size={19} className="text-[#b4872d]" /><h3 className="font-semibold text-[#14213a]">Status do projeto</h3></div><div className="mt-5 space-y-4"><Status label="Página pública" value="Estrutura criada" /><Status label="Busca por município e bairro" value="Configurada" /><Status label="Galeria de fotos" value="Configurada" /><Status label="Cadastro real de imóveis" value="Próxima etapa" pending /><Status label="Banco de dados e segurança" value="Pendente" pending /></div></section>
    </div>
    <div className="mt-5 rounded-2xl border border-[#ead9b4] bg-[#fbf7ee] p-5"><div className="flex gap-3"><ShieldCheck className="mt-0.5 shrink-0 text-[#a77b25]" size={20} /><div><h3 className="text-sm font-semibold text-[#6f5119]">Painel em modo de visualização</h3><p className="mt-1 text-xs leading-5 text-[#806a43]">Esta primeira versão apresenta a estrutura visual e a navegação. Os anúncios exibidos ainda são demonstrativos; os formulários não gravam dados e não existe autenticação ativa.</p></div></div></div>
  </>;
}

function QuickAction({ icon: Icon, title, text, onClick }: { icon: typeof Plus; title: string; text: string; onClick: () => void }) {
  return <button onClick={onClick} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-left transition hover:border-[#d7bd83] hover:bg-[#fcfaf5]"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f7f1e5] text-[#a77b25]"><Icon size={19} /></span><span className="min-w-0"><span className="block text-sm font-semibold text-slate-700">{title}</span><span className="mt-1 block text-xs text-slate-400">{text}</span></span><ChevronRight className="ml-auto shrink-0 text-slate-300" size={17} /></button>;
}

function Status({ label, value, pending = false }: { label: string; value: string; pending?: boolean }) {
  return <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0"><span className="text-xs text-slate-500">{label}</span><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${pending ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>{value}</span></div>;
}

function Listings({ onNew }: { onNew: () => void }) {
  const rows = [
    ["Apartamento aconchegante próximo ao comércio", "Duque de Caxias · Centro", "R$ 285.000", "Publicado"],
    ["Casa com quintal em rua residencial", "Duque de Caxias · Jardim Primavera", "R$ 340.000", "Publicado"],
    ["Casa ampla com varanda", "Duque de Caxias · Xerém", "R$ 395.000", "Publicado"],
    ["Casa moderna com espaço gourmet", "Duque de Caxias · Vila Maria Helena", "R$ 315.000", "Publicado"],
  ];
  return <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5"><div><h3 className="font-semibold text-[#14213a]">Anúncios de exemplo</h3><p className="mt-1 text-xs text-slate-400">A lista real será conectada ao banco de dados.</p></div><button onClick={onNew} className="rounded-lg bg-[#14213a] px-3 py-2 text-xs font-semibold text-white">+ Novo anúncio</button></div><div className="flex items-center gap-2 border-b border-slate-100 px-5 py-3 text-slate-400"><Search size={15} /><span className="text-xs">Busca demonstrativa</span></div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left"><thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400"><tr><th className="px-5 py-3">Imóvel</th><th className="px-5 py-3">Localização</th><th className="px-5 py-3">Valor</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Ação</th></tr></thead><tbody>{rows.map((row) => <tr key={row[0]} className="border-t border-slate-100 text-xs"><td className="px-5 py-4 font-semibold text-slate-700">{row[0]}</td><td className="px-5 py-4 text-slate-500">{row[1]}</td><td className="px-5 py-4 font-semibold text-[#a77b25]">{row[2]}</td><td className="px-5 py-4"><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">{row[3]}</span></td><td className="px-5 py-4 text-slate-400">Visualização</td></tr>)}</tbody></table></div></section>;
}

function NewListing({ onSave }: { onSave: () => void }) {
  return <form onSubmit={(event) => { event.preventDefault(); onSave(); }} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"><div className="mb-6"><h3 className="font-semibold text-[#14213a]">Dados do imóvel</h3><p className="mt-1 text-xs text-slate-400">Prévia do formulário de cadastro. Ainda não salva anúncios.</p></div><div className="grid gap-5 md:grid-cols-2"><Field label="Título do anúncio" placeholder="Ex.: Casa com 3 quartos e quintal" /><Field label="Tipo de imóvel" placeholder="Selecione o tipo" select /><Field label="Município" placeholder="Selecione o município" select /><Field label="Bairro" placeholder="Selecione o bairro" select /><Field label="Preço" placeholder="R$ 0,00" /><Field label="Área (m²)" placeholder="Ex.: 85" /><Field label="Quartos" placeholder="Quantidade" /><Field label="Suítes" placeholder="Quantidade" /><Field label="Banheiros" placeholder="Quantidade" /><Field label="Vagas" placeholder="Quantidade" /></div><div className="mt-5"><label className="mb-2 block text-xs font-semibold text-slate-600">Descrição do imóvel</label><textarea rows={4} placeholder="Descreva os detalhes do imóvel..." className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#c99b3c]" /></div><div className="mt-5 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-7 text-center"><Camera className="mx-auto text-slate-400" size={25} /><p className="mt-2 text-sm font-semibold text-slate-600">Adicionar fotos do imóvel</p><p className="mt-1 text-xs text-slate-400">O envio de imagens será habilitado na integração do painel.</p></div><div className="mt-6 flex flex-wrap justify-end gap-3"><button type="reset" className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600">Limpar</button><button type="submit" className="rounded-xl bg-[#c99b3c] px-5 py-3 text-sm font-semibold text-[#14213a]">Salvar anúncio</button></div></form>;
}

function Field({ label, placeholder, select = false }: { label: string; placeholder: string; select?: boolean }) {
  return <label className="block"><span className="mb-2 block text-xs font-semibold text-slate-600">{label}</span>{select ? <select defaultValue="" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-500 outline-none focus:border-[#c99b3c]"><option value="">{placeholder}</option><option>Opção demonstrativa</option></select> : <input placeholder={placeholder} className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#c99b3c]" />}</label>;
}

function Placeholder({ icon: Icon, title, description }: { icon: typeof Users; title: string; description: string }) {
  return <section className="grid min-h-[360px] place-items-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"><div className="max-w-md"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#f7f1e5] text-[#a77b25]"><Icon size={25} /></span><h3 className="mt-5 text-lg font-semibold text-[#14213a]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{description}</p><span className="mt-5 inline-flex rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-semibold text-amber-700">Estrutura inicial · próxima etapa</span></div></section>;
}

function SettingsPanel() {
  return <div className="grid gap-5 lg:grid-cols-2"><section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="font-semibold text-[#14213a]">Identidade do site</h3><p className="mt-1 text-xs text-slate-400">Informações que aparecem na página pública.</p><div className="mt-5 space-y-4"><Field label="Nome do site" placeholder="Imóveis de Boa" /><Field label="Telefone / WhatsApp" placeholder="(21) 00000-0000" /><Field label="E-mail de contato" placeholder="contato@seudominio.com.br" /></div></section><section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="font-semibold text-[#14213a]">Preferências e segurança</h3><p className="mt-1 text-xs text-slate-400">Controles previstos para a próxima etapa.</p><div className="mt-5 space-y-4"><Status label="Endereço do painel" value="/login" /><Status label="Autenticação" value="Não habilitada" pending /><Status label="Banco de dados" value="Não conectado" pending /><Status label="Backup automático" value="A configurar" pending /></div></section></div>;
}
