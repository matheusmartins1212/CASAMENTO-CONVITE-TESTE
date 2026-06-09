"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, CalendarDays, Car, Check, ChevronRight, Clock3,
  Copy, ExternalLink, Heart, LockKeyhole, MapPin, MessageCircle, Music2,
  Play, Shirt, Sparkles, Users, Utensils, Volume2, VolumeX, X,
} from "lucide-react";

type Guest = {
  id: string;
  name: string;
  user: string;
  password: string;
  message: string;
  portraitPosition: string;
  customVideo?: string;
};

const guests: Guest[] = [
  {
    id: "jonas-thaina",
    name: "Jonas & Thainá",
    user: "Jonas e Thainá",
    password: "0711",
    message: "Vocês estiveram presentes nos capítulos que nos trouxeram até aqui. Entre conversas, risadas e memórias que guardamos com carinho, a amizade de vocês se tornou parte essencial da nossa história.",
    portraitPosition: "64% center",
    customVideo: "https://www.youtube.com/embed/Scxs7L0vhZ4",
  },
  {
    id: "lucas-marina",
    name: "Lucas & Marina",
    user: "Lucas e Marina",
    password: "0711",
    message: "A vida foi generosa ao cruzar nossos caminhos com os de vocês. Queremos celebrar o amor cercados por quem torna a caminhada mais leve, verdadeira e cheia de significado.",
    portraitPosition: "36% center",
  },
];

const story = [
  { year: "2018", title: "O primeiro encontro", text: "Um encontro sem grandes planos. Uma conversa que não queríamos que acabasse." },
  { year: "2019", title: "Escolhemos caminhar juntos", text: "A vida ganhou companhia, novos lugares e um jeito só nosso de viver os dias." },
  { year: "2024", title: "O nosso sim", text: "Em um fim de tarde inesquecível, transformamos certeza em promessa." },
  { year: "2026", title: "O começo de tudo", text: "Agora queremos viver esse capítulo ao lado das pessoas que amamos." },
];

const weddingDetails = [
  { id: "date", icon: CalendarDays, label: "Data", title: "07 de novembro de 2026", note: "Sábado" },
  { id: "time", icon: Clock3, label: "Horário", title: "15h30", note: "Cerimônia pontualmente" },
  { id: "location", icon: MapPin, label: "Local", title: "Clube dos Lagos", note: "Abrir no mapa" },
  { id: "dress-code", icon: Shirt, label: "Traje", title: "Passeio completo", note: "Elegante e confortável" },
  { id: "parking", icon: Car, label: "Estacionamento", title: "No local", note: "Com acesso sinalizado" },
  { id: "contact", icon: MessageCircle, label: "Contato", title: "Fale com os noivos", note: "Em caso de dúvidas" },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
} as const;

function Brand({ light = false }: { light?: boolean }) {
  return <div className={`brand ${light ? "brand-light" : ""}`}><span>M</span><i /> <span>C</span></div>;
}

function Pill({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><Sparkles size={13} />{children}</div>;
}

function Login({ onLogin }: { onLogin: (guest: Guest) => void }) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const normalized = user.trim().toLowerCase();
    const guest = guests.find((item) => item.user.toLowerCase() === normalized && item.password === password);
    if (!guest) {
      setError("Não encontramos esse acesso. Confira os dados enviados pelos noivos.");
      return;
    }
    localStorage.setItem("wedding-guest", guest.id);
    onLogin(guest);
  }

  return (
    <main className="login">
      <div className="login-backdrop" />
      <div className="login-grain" />
      <motion.header className="login-top" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <Brand light />
        <span>Convite privado · 07.11.2026</span>
      </motion.header>
      <motion.section className="login-copy" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: .15 }}>
        <p className="login-kicker">Para pessoas que fazem parte da nossa história</p>
        <h1>Matheus <em>&</em> Cindy</h1>
        <p>Preparamos algo especial para vocês.</p>
        <ArrowDown size={18} />
      </motion.section>
      <motion.form className="login-card" onSubmit={submit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .35 }}>
        <div className="lock"><LockKeyhole size={17} /></div>
        <div>
          <span className="overline">Acesso exclusivo</span>
          <h2>Bem-vindos</h2>
          <p>Usem os dados que enviamos para abrir este convite.</p>
        </div>
        <label>Nome do casal<input value={user} onChange={(e) => setUser(e.target.value)} /></label>
        <label>Senha<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" /></label>
        {error && <motion.p className="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{error}</motion.p>}
        <button className="button button-dark" type="submit">Abrir nosso convite <ArrowRight size={16} /></button>
      </motion.form>
    </main>
  );
}

function Countdown() {
  const target = useMemo(() => new Date("2026-11-07T15:30:00-04:00").getTime(), []);
  const [diff, setDiff] = useState(Math.max(0, target - Date.now()));
  useEffect(() => {
    const timer = setInterval(() => setDiff(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(timer);
  }, [target]);
  const units = [
    ["Dias", Math.floor(diff / 86400000)],
    ["Horas", Math.floor((diff / 3600000) % 24)],
    ["Minutos", Math.floor((diff / 60000) % 60)],
    ["Segundos", Math.floor((diff / 1000) % 60)],
  ];
  return <div className="countdown">{units.map(([label, value]) => <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}</div>;
}

function Confetti() {
  return <div className="confetti">{Array.from({ length: 22 }).map((_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>;
}

function Invitation({ guest, onLogout }: { guest: Guest; onLogout: () => void }) {
  const [accepted, setAccepted] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [rsvpDone, setRsvpDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [weddingVideoMuted, setWeddingVideoMuted] = useState(false);
  const [weddingVideoReady, setWeddingVideoReady] = useState(false);
  const weddingVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const resetKey = "acceptance-reset-jonas-thaina-v1";
    if (guest.id === "jonas-thaina" && !localStorage.getItem(resetKey)) {
      localStorage.removeItem(`accepted-${guest.id}`);
      localStorage.setItem(resetKey, "done");
    }
    setAccepted(localStorage.getItem(`accepted-${guest.id}`) === "yes");
    setRsvpDone(localStorage.getItem(`rsvp-${guest.id}`) === "yes");
  }, [guest.id]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setWeddingVideoReady(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!weddingVideoReady) return;
    const video = weddingVideoRef.current;
    video?.load();
    if (!video) return;
    void video.play().catch(() => {
      video.muted = true;
      setWeddingVideoMuted(true);
      void video.play();
    });
  }, [weddingVideoReady]);

  function accept() {
    localStorage.setItem(`accepted-${guest.id}`, "yes");
    setAccepted(true);
  }

  function submitRsvp(event: FormEvent) {
    event.preventDefault();
    const form = new FormData(event.currentTarget as HTMLFormElement);
    localStorage.setItem(`rsvp-data-${guest.id}`, JSON.stringify(Object.fromEntries(form.entries())));
    localStorage.setItem(`rsvp-${guest.id}`, "yes");
    setRsvpDone(true);
  }

  function toggleWeddingVideoAudio() {
    const video = weddingVideoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setWeddingVideoMuted(nextMuted);
    void video.play().catch(() => undefined);
  }

  const gallery = ["gallery-one", "gallery-two", "gallery-three", "gallery-four"];

  return (
    <main className="site">
      <nav><Brand /><div><a href="#historia">Nossa história</a><a href="#detalhes">Detalhes</a><a href="#presenca">Presença</a><button onClick={onLogout}>Sair</button></div></nav>

      <section className="welcome">
        <div className="welcome-image" />
        <div className="welcome-fade" />
        <motion.div className="welcome-copy" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9 }}>
          <Pill>Este convite é de vocês</Pill>
          <h1>Olá, <em>{guest.name}</em></h1>
          <p>{guest.message}</p>
          <span className="signature">Com carinho, Matheus & Cindy</span>
        </motion.div>
        <div className="scroll-note"><span>Continuem</span><ArrowDown size={15} /></div>
      </section>

      <motion.section className="ask section" {...reveal}>
        <span className="section-number">01 · Um pedido especial</span>
        <Heart size={25} strokeWidth={1.3} />
        <h2>Queremos vocês<br /><em>ao nosso lado.</em></h2>
        <p>Mais do que testemunhas de um dia, queremos que sejam parte viva da nossa história. Nos melhores momentos, nos desafios e em tudo que ainda construiremos.</p>
        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.button key="accept" className="button button-gold" onClick={accept} exit={{ opacity: 0, scale: .95 }}>
              Sim, aceitamos ser padrinhos <Heart size={16} fill="currentColor" />
            </motion.button>
          ) : (
            <motion.div key="thanks" className="accepted" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }}>
              <Confetti /><span><Check size={18} /></span><strong>Agora é oficial!</strong><p>Nosso coração está em festa. Obrigado por dizerem sim.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      <section className="event-hero">
        <div className="event-overlay" />
        <motion.div {...reveal}>
          <span className="overline light">O dia que escolhemos para sempre</span>
          <h2>Matheus <em>&</em> Cindy</h2>
          <div className="event-meta"><span>07 Novembro 2026</span><i /><span>15h30</span><i /><span>Clube dos Lagos</span></div>
          <div className="actions">
            <a className="button button-light" href="https://maps.google.com/?q=Clube+dos+Lagos" target="_blank">Ver localização <MapPin size={16} /></a>
            <a className="button button-ghost" href="#presenca">Confirmar presença <ArrowDown size={16} /></a>
          </div>
        </motion.div>
      </section>

      <motion.section className="count-section section" {...reveal}>
        <span className="section-number">Até o nosso grande dia</span>
        <h2>Cada dia nos deixa<br /><em>mais perto.</em></h2>
        <Countdown />
      </motion.section>

      <section id="historia" className="story section">
        <motion.div className="section-heading" {...reveal}><span className="section-number">02 · Nossa história</span><h2>Todo amor tem<br /><em>seus capítulos.</em></h2></motion.div>
        <div className="timeline">
          {story.map((item, index) => <motion.article key={item.year} {...reveal}><span>{String(index + 1).padStart(2, "0")}</span><div><b>{item.year}</b><h3>{item.title}</h3><p>{item.text}</p></div></motion.article>)}
        </div>
      </section>

      <section className="gallery section">
        <motion.div className="section-heading side" {...reveal}><div><span className="section-number">03 · Memórias</span><h2>Um pouco do<br /><em>nosso mundo.</em></h2></div><p>Alguns instantes viram memórias. Outros viram parte de quem somos.</p></motion.div>
        <div className="gallery-grid">{gallery.map((className, index) => <motion.button {...reveal} key={className} className={className} onClick={() => setLightbox(className)} aria-label={`Abrir foto ${index + 1}`}><span>{String(index + 1).padStart(2, "0")} / 04</span></motion.button>)}</div>
      </section>

      <section className="video-section section">
        <motion.div className="video-card" {...reveal}>
          <div className="video-image wedding-film">
            <video
              ref={weddingVideoRef}
              loop
              muted={weddingVideoMuted}
              playsInline
              preload="metadata"
              disablePictureInPicture
              controls={false}
              tabIndex={-1}
              onContextMenu={(event) => event.preventDefault()}
            >
              {weddingVideoReady && <source src="/Nosso%20sim%20web.mp4" type="video/mp4" />}
            </video>
          </div>
          <div className="video-copy"><span className="section-number">04 · Nosso sim</span><h2>Onde tudo ganhou<br /><em>um novo significado.</em></h2><p>Um instante que guardaremos para sempre e que agora queremos dividir com vocês.</p></div>
        </motion.div>
      </section>

      {guest.customVideo && <motion.section className="custom-video section" {...reveal}><Pill>Só para vocês</Pill><h2>Uma mensagem especial<br /><em>para {guest.name}.</em></h2><div className="custom-player"><iframe src={guest.customVideo} title="Mensagem especial" allowFullScreen /></div></motion.section>}

      <section id="detalhes" className="details section">
        <motion.div className="section-heading" {...reveal}><span className="section-number">05 · Para se programarem</span><h2>Os detalhes do<br /><em>nosso encontro.</em></h2></motion.div>
        <motion.div className="detail-grid" {...reveal}>
          {weddingDetails.map(({ id, icon: Icon, label, title, note }) => (
            <article key={id}>
              <Icon size={20} strokeWidth={1.5} />
              <span>{label}</span>
              <h3>{title}</h3>
              <p>{note}</p>
              <ChevronRight size={16} />
            </article>
          ))}
        </motion.div>
      </section>

      <section className="private section">
        <motion.div className="private-top" {...reveal}><div><span className="section-number light">06 · Área dos padrinhos</span><h2>Informações que<br /><em>ficam entre nós.</em></h2></div><LockKeyhole size={22} /></motion.div>
        <div className="private-list">
          <motion.article {...reveal}><span>14h30</span><div><b>Chegada dos padrinhos</b><p>Recepção no lounge principal para alinhamento e fotos.</p></div><Clock3 size={18} /></motion.article>
          <motion.article {...reveal}><span>Traje</span><div><b>Paleta em tons terrosos</b><p>Escolham tons entre marrom, areia e verde oliva. Em breve enviaremos o guia completo.</p></div><Shirt size={18} /></motion.article>
          <motion.article {...reveal}><span>Grupo</span><div><b>WhatsApp dos padrinhos</b><p>Nosso canal para cronograma, novidades e todos os combinados.</p></div><MessageCircle size={18} /></motion.article>
        </div>
        <motion.button {...reveal} className="button button-light" onClick={() => { navigator.clipboard?.writeText("https://chat.whatsapp.com/convite"); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? "Link copiado" : "Copiar link do grupo"} <Copy size={15} /></motion.button>
      </section>

      <section id="presenca" className="rsvp section">
        <motion.div className="rsvp-copy" {...reveal}><span className="section-number">07 · RSVP</span><h2>Podemos contar<br /><em>com vocês?</em></h2><p>Escolham uma resposta para este convite até 07 de setembro de 2026.</p></motion.div>
        <motion.form className="rsvp-form" onSubmit={submitRsvp} {...reveal}>
          {rsvpDone ? <div className="rsvp-success"><span><Check size={22} /></span><h3>Presença registrada</h3><p>Obrigado por responderem. Nos vemos em breve!</p><button type="button" className="text-button" onClick={() => setRsvpDone(false)}>Alterar resposta</button></div> : <>
            <div><span className="question">Resposta do convite</span><label className="radio"><input required type="radio" name="presence" value="yes" /><span>Sim, aceitamos o convite</span></label><label className="radio"><input type="radio" name="presence" value="no" /><span>Infelizmente, não poderemos aceitar</span></label></div>
            <label>Mensagem para os noivos<textarea name="message" placeholder="Deixem uma mensagem para nós..." /></label>
            <button className="button button-dark">Enviar resposta <ArrowRight size={16} /></button>
          </>}
        </motion.form>
      </section>

      <footer><div className="footer-image" /><div className="footer-overlay" /><motion.div {...reveal}><Brand light /><p>Obrigado por fazerem parte da nossa história.</p><h2>Não conseguimos imaginar<br />este momento <em>sem vocês.</em></h2><span>Com carinho,</span><strong>Matheus & Cindy</strong><small>07 · 11 · 2026</small></motion.div></footer>

      <button className="floating-audio-toggle" type="button" onClick={toggleWeddingVideoAudio} aria-label={weddingVideoMuted ? "Ativar áudio" : "Silenciar áudio"}>
        {weddingVideoMuted ? <VolumeX size={19} /> : <Volume2 size={19} />}
        <span>{weddingVideoMuted ? "Ativar áudio" : "Silenciar"}</span>
      </button>

      <AnimatePresence>{lightbox && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}><button onClick={() => setLightbox(null)}><X /></button>{lightbox === "video" ? <iframe src="https://www.youtube.com/embed/Scxs7L0vhZ4?autoplay=1" title="Vídeo do pedido" allow="autoplay" allowFullScreen /> : <div className={lightbox} />}</motion.div>}</AnimatePresence>
    </main>
  );
}

export default function Home() {
  const [guest, setGuest] = useState<Guest | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem("wedding-guest");
    if (saved) setGuest(guests.find((item) => item.id === saved) || null);
  }, []);
  return <AnimatePresence mode="wait">{guest ? <Invitation key="site" guest={guest} onLogout={() => { localStorage.removeItem("wedding-guest"); setGuest(null); }} /> : <Login key="login" onLogin={setGuest} />}</AnimatePresence>;
}
