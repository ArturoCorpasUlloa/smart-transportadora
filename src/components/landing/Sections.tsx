import { useEffect, useState, type FormEvent } from "react";
import {
  Box,
  Clock,
  ShieldCheck,
  MapPin,
  Phone,
  Menu,
  X,
  MessageCircle,
  Truck,
  Route as RouteIcon,
  Moon,
  Sun,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

export const PHONE = "304 620 4315";
const TEL = "tel:+573046204315";
const WA = "https://wa.me/573046204315";

const nav = [
  ["Inicio", "#inicio"],
  ["Servicios", "#servicios"],
  ["Rutas", "#rutas"],
  ["Flota", "#flota"],
  ["Contacto", "#contacto"],
] as const;

const fleetPhotos = [
  {
    src: "/images/fleet/vehicle-01.png",
    alt: "Camión JAC blanco y azul de la flota, visto de frente y de lado.",
    width: 295,
    height: 310,
  },
  {
    src: "/images/fleet/vehicle-02.png",
    alt: "Camión JAC blanco y azul, vista cercana de la cabina.",
    width: 242,
    height: 410,
  },
  {
    src: "/images/fleet/vehicle-03.png",
    alt: "Camión furgón azul y blanco de la flota, visto de lado.",
    width: 458,
    height: 385,
  },
  {
    src: "/images/fleet/vehicle-04.png",
    alt: "Camión Foton azul y blanco de la flota, visto de frente y de lado.",
    width: 297,
    height: 258,
  },
] as const;

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className="flex items-center gap-2" aria-label="Smart Transportadora, inicio">
      <img
        src="/images/smart-logo.png"
        alt=""
        width={48}
        height={42}
        className="h-10 w-12 rounded-md bg-white object-contain p-0.5"
      />
      <span className="leading-none">
        <span className={`block font-display text-2xl font-black italic tracking-tight ${light ? "text-primary-foreground" : "text-foreground"}`}>SMART</span>
        <span className={`block text-[10px] font-semibold tracking-[0.35em] ${light ? "text-silver" : "text-muted-foreground"}`}>TRANSPORTADORA</span>
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("smart-theme");
    const initialDark = savedTheme === "dark";
    setDark(initialDark);
    document.documentElement.classList.toggle("dark", initialDark);
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem("smart-theme", nextDark ? "dark" : "light");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-5 lg:gap-7 md:flex">
          {nav.map(([l, h]) => (
            <a key={h} href={h} className="text-sm font-medium text-foreground/80 transition-colors hover:text-royal">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={WA} target="_blank" rel="noopener noreferrer" aria-label={`Escríbenos por WhatsApp al ${PHONE}`} className="hidden items-center gap-2 rounded-md bg-royal px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-navy md:inline-flex">
            <MessageCircle className="size-4" /> {PHONE}
          </a>
          <button type="button" onClick={toggleTheme} aria-label={dark ? "Activar modo claro" : "Activar modo oscuro"} aria-pressed={dark} className="grid size-10 place-items-center rounded-md text-foreground transition hover:bg-secondary">
            {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
        </div>
        <button type="button" className="md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav aria-label="Móvil" className="border-t border-border bg-background px-4 py-4 md:hidden">
          {nav.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2 font-medium">{l}</a>
          ))}
          <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 rounded-md bg-royal px-4 py-2 font-semibold text-primary-foreground"><MessageCircle className="size-4" /> Cotizar por WhatsApp</a>
        </nav>
      )}
    </header>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-hero pt-16 text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-3 py-1 text-xs font-semibold tracking-widest text-silver">
            <ShieldCheck className="size-4" /> SEGURIDAD, PUNTUALIDAD Y CONFIANZA
          </p>
          <h1 className="font-display text-5xl font-black italic uppercase leading-[0.95] md:text-7xl">
            Transporte de carga en la Costa Caribe que <span className="text-silver">conecta destinos</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-primary-foreground/80">
            Cargamos tu confianza, entregamos soluciones. Movemos tu mercancía entre Santa Marta, Barranquilla, Cartagena y Valledupar con camiones furgón propios.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={TEL} className="inline-flex items-center gap-2 rounded-md bg-primary-foreground px-6 py-3 font-semibold text-navy transition hover:bg-silver"><Phone className="size-5" /> Llamar ahora</a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 font-semibold transition hover:bg-primary-foreground/10"><MessageCircle className="size-5" /> Cotizar por WhatsApp</a>
          </div>
        </div>
        <div className="relative">
          <img
            src={fleetPhotos[2].src}
            alt={fleetPhotos[2].alt}
            width={fleetPhotos[2].width}
            height={fleetPhotos[2].height}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-xl bg-white object-contain p-1 shadow-card ring-1 ring-primary-foreground/20"
          />
          <div className="absolute -bottom-5 -left-4 rounded-lg bg-background px-5 py-3 text-foreground shadow-card">
            <p className="font-display text-xl font-black italic leading-none">Transportamos más que carga</p>
            <p className="text-xs text-muted-foreground">Tu mejor opción en transporte</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  { icon: Box, t: "Todo tipo de carga", d: "Liviana, pesada y seca." },
  { icon: Clock, t: "Entregas puntuales", d: "Cumplimos nuestros tiempos de entrega." },
  { icon: ShieldCheck, t: "Carga segura", d: "Cuidamos tu mercancía como si fuera nuestra." },
  { icon: MapPin, t: "Cobertura confiable", d: "Rutas frecuentes y seguimiento constante." },
];

function SectionTitle({ k, t, d }: { k: string; t: string; d?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="text-sm font-semibold tracking-widest text-royal">{k}</p>
      <h2 className="mt-2 font-display text-4xl font-black italic uppercase text-foreground md:text-5xl">{t}</h2>
      {d && <p className="mt-3 text-muted-foreground">{d}</p>}
    </div>
  );
}

export function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl px-4 py-24">
      <SectionTitle k="SERVICIOS" t="Soluciones de transporte a tu medida" d="Desde pequeños envíos hasta carga completa, con la atención que tu negocio merece." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: I, t, d }) => (
          <article key={t} className="group rounded-xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-card">
            <span className="grid size-12 place-items-center rounded-full bg-navy text-primary-foreground transition group-hover:bg-royal"><I className="size-6" /></span>
            <h3 className="mt-5 font-display text-2xl font-extrabold uppercase text-foreground">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

type RoutePhoto = {
  src: string;
  alt: string;
  caption: string;
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
  width: number;
  height: number;
};

type CityRoute = {
  c: string;
  photos: RoutePhoto[];
};

const routes: CityRoute[] = [
  {
    c: "Santa Marta",
    photos: [
      {
        src: "/images/cities/santa-marta-rodadero.jpg",
        alt: "Playa de El Rodadero en Santa Marta",
        caption: "Playa de El Rodadero",
        author: "Julieth Gómez Durán",
        source: "https://commons.wikimedia.org/wiki/File:El_Rodadero,_Santa_Marta,_Colombia.jpg",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        width: 1280,
        height: 709,
      },
      {
        src: "/images/cities/santa-marta-morro.jpg",
        alt: "El morro visto desde el malecón de Santa Marta",
        caption: "El morro desde el malecón",
        author: "Nathaly 1106",
        source:
          "https://commons.wikimedia.org/wiki/File:Vista_al_morro_desde_el_malec%C3%B3n_de_Santa_Marta_(Colombia).jpg",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        width: 1280,
        height: 960,
      },
      {
        src: "/images/cities/santa-marta-catedral.jpg",
        alt: "Fachada de la Catedral Basílica de Santa Marta",
        caption: "Catedral Basílica de Santa Marta",
        author: "Felipe Restrepo Acosta",
        source:
          "https://commons.wikimedia.org/wiki/File:2018_Santa_Marta_(Colombia)_-_Catedral_Bas%C3%ADlica_de_Santa_Marta.jpg",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        width: 1280,
        height: 1600,
      },
    ],
  },
  {
    c: "Barranquilla",
    photos: [
      {
        src: "/images/cities/barranquilla-museo-caribe.jpg",
        alt: "Museo del Caribe en Barranquilla",
        caption: "Museo del Caribe",
        author: "Mark Koester",
        source: "https://www.flickr.com/photos/92055321@N08/9508361702",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        width: 1024,
        height: 768,
      },
      {
        src: "/images/cities/barranquilla-vista-urbana.jpg",
        alt: "Vista urbana de Barranquilla, Colombia",
        caption: "Barranquilla urbana",
        author: "samuel.ioannidis",
        source: "https://www.flickr.com/photos/154742265@N04/29225619517",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        width: 1024,
        height: 563,
      },
      {
        src: "/images/cities/barranquilla-carnaval.jpg",
        alt: "Celebración del Carnaval de Barranquilla",
        caption: "Carnaval de Barranquilla",
        author: "Michele Mariani",
        source: "https://www.flickr.com/photos/42225839@N03/6964117247",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        width: 1024,
        height: 768,
      },
    ],
  },
  {
    c: "Cartagena",
    photos: [
      {
        src: "/images/cities/cartagena-calle-historica.jpg",
        alt: "Calle histórica de Cartagena de Indias",
        caption: "Calle histórica",
        author: "Zane Bolen",
        source: "https://unsplash.com/@zanebolen",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
        width: 1200,
        height: 900,
      },
      {
        src: "/images/cities/cartagena-plaza.jpg",
        alt: "Plaza en el centro histórico de Cartagena",
        caption: "Plaza del centro histórico",
        author: "Zane Bolen",
        source: "https://unsplash.com/@zanebolen",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
        width: 1200,
        height: 900,
      },
      {
        src: "/images/cities/cartagena-torre-reloj.jpg",
        alt: "Torre del Reloj de Cartagena",
        caption: "Torre del Reloj",
        author: "Sergio Aguirre",
        source: "https://unsplash.com/@sergioaguirre",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
        width: 1200,
        height: 900,
      },
    ],
  },
  {
    c: "Valledupar",
    photos: [
      {
        src: "/images/cities/valledupar-aerea.jpg",
        alt: "Vista aérea de Valledupar",
        caption: "Panorámica de Valledupar",
        author: "Danlon001",
        source: "https://commons.wikimedia.org/wiki/File:Valledupar_Aire.JPG",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        width: 1280,
        height: 703,
      },
      {
        src: "/images/cities/valledupar-sierra-nevada.jpg",
        alt: "Sierra Nevada vista desde la plaza Alfonso López de Valledupar",
        caption: "Sierra Nevada desde la plaza Alfonso López",
        author: "fdoandres",
        source:
          "https://commons.wikimedia.org/wiki/File:La_sierra_nevada_desde_la_plaza_alfonso_lopez_-_panoramio.jpg",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        width: 1280,
        height: 881,
      },
      {
        src: "/images/cities/valledupar-plaza-alfonso-lopez.jpg",
        alt: "Escultura de la plaza Alfonso López en Valledupar",
        caption: "Plaza Alfonso López",
        author: "Alonso Cárdenas",
        source:
          "https://commons.wikimedia.org/wiki/File:Valledupar,_Escultura_Plaza_Alfonso_L%C3%B3pez_-_panoramio.jpg",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        width: 1280,
        height: 1707,
      },
    ],
  },
];

function CityCarousel({ route }: { route: CityRoute }) {
  const [api, setApi] = useState<CarouselApi>();
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    if (!api) return;
    const updateActivePhoto = () => setActivePhoto(api.selectedScrollSnap());
    updateActivePhoto();
    api.on("select", updateActivePhoto);
    return () => {
      api.off("select", updateActivePhoto);
    };
  }, [api]);

  return (
    <article className="overflow-hidden rounded-xl bg-card shadow-card">
      <Carousel opts={{ loop: true }} setApi={setApi} aria-label={`Fotos de ${route.c}`}>
        <CarouselContent>
          {route.photos.map((photo, index) => (
            <CarouselItem
              key={photo.src}
              role="group"
              aria-label={`${index + 1} de ${route.photos.length}`}
            >
              <figure className="relative">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  width={photo.width}
                  height={photo.height}
                  className="aspect-[4/3] w-full object-cover"
                />
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious
          aria-label={`Foto anterior de ${route.c}`}
          className="left-3 border-0 bg-background/90 shadow-card hover:bg-background"
        />
        <CarouselNext
          aria-label={`Foto siguiente de ${route.c}`}
          className="right-3 border-0 bg-background/90 shadow-card hover:bg-background"
        />
      </Carousel>
      <div className="flex items-center justify-between gap-3 px-5 pt-4">
        <p aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">
          Foto {activePhoto + 1} de {route.photos.length}
        </p>
        <div
          className="flex items-center gap-2"
          role="group"
          aria-label={`Elegir foto de ${route.c}`}
        >
          {route.photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`Ver foto ${index + 1} de ${route.c}`}
              aria-pressed={activePhoto === index}
              className={`size-2.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal ${
                activePhoto === index
                  ? "bg-royal"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
              }`}
            />
          ))}
        </div>
      </div>
      <div className="p-5 pt-3">
        <h3 className="flex items-center gap-2 font-display text-3xl font-black italic uppercase text-foreground">
          <MapPin className="size-6 text-royal" /> {route.c}
        </h3>
      </div>
    </article>
  );
}

export function Routes() {
  return (
    <section id="rutas" className="bg-secondary py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle k="COBERTURA" t="Cubrimos las rutas de la Costa" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {routes.map((route) => (
            <CityCarousel key={route.c} route={route} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Fleet() {
  const items = [
    { i: Truck, t: "Camiones furgón cerrados", d: "Tu carga protegida del clima y a salvo." },
    { i: Box, t: "Carga liviana, pesada y seca", d: "Soluciones para distintos tipos de mercancía." },
    { i: RouteIcon, t: "Seguimiento constante", d: "Sabes dónde está tu envío en todo momento." },
  ];
  return (
    <section id="flota" className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 md:grid-cols-2">
      <div className="grid grid-cols-2 gap-3">
        {fleetPhotos.map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            width={photo.width}
            height={photo.height}
            className="aspect-[4/3] w-full rounded-lg bg-white object-contain p-1 shadow-card"
          />
        ))}
      </div>
      <div>
        <SectionTitle k="NUESTRA FLOTA" t="Vehículos listos para cada viaje" />
        <ul className="space-y-6">
          {items.map(({ i: I, t, d }) => (
            <li key={t} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-royal/10 text-royal"><I className="size-5" /></span>
              <div><h3 className="font-display text-xl font-extrabold uppercase text-foreground">{t}</h3><p className="text-sm text-muted-foreground">{d}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Why() {
  const stats = [["4", "Ciudades conectadas"], ["100%", "Carga asegurada"], ["24/7", "Atención por WhatsApp"], ["+1.000", "Entregas realizadas"]];
  return (
    <section aria-label="Por qué elegirnos" className="bg-hero py-20 text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 text-center sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([n, l]) => (
          <div key={l}><p className="font-display text-6xl font-black italic">{n}</p><p className="mt-1 text-silver">{l}</p></div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hola, soy ${name}. ${msg}`);
    window.open(`${WA}?text=${text}`, "_blank", "noopener");
  };
  const field = "w-full rounded-md border border-input bg-background px-4 py-3 outline-hidden focus:ring-2 focus:ring-royal";
  return (
    <section id="contacto" className="mx-auto grid max-w-6xl gap-12 px-4 py-24 md:grid-cols-2">
      <div>
        <SectionTitle k="CONTÁCTANOS" t="Cotiza tu envío hoy" d="Cuéntanos qué necesitas mover y te respondemos en minutos." />
        <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-xl bg-navy p-6 text-primary-foreground transition hover:bg-royal">
          <span className="grid size-14 place-items-center rounded-lg bg-royal"><MessageCircle className="size-7" /></span>
          <span><span className="block text-sm text-silver">Escríbenos por WhatsApp</span><span className="font-display text-3xl font-black sm:text-4xl">{PHONE}</span></span>
        </a>
      </div>
      <form onSubmit={submit} className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-card">
        <div><label htmlFor="name" className="mb-1 block text-sm font-medium">Nombre</label><input id="name" required value={name} onChange={(e) => setName(e.target.value)} className={field} /></div>
        <div><label htmlFor="msg" className="mb-1 block text-sm font-medium">¿Qué necesitas transportar?</label><textarea id="msg" required rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} className={field} placeholder="Origen, destino y tipo de carga" /></div>
        <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-royal px-6 py-3 font-semibold text-primary-foreground transition hover:bg-navy"><MessageCircle className="size-5" /> Enviar por WhatsApp</button>
      </form>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div><Logo light /><p className="mt-4 font-display text-xl italic text-silver">Tu mejor opción en transporte</p></div>
        <div><h2 className="font-display text-lg font-bold uppercase">Rutas</h2><ul className="mt-2 space-y-1 text-sm text-silver"><li>Santa Marta</li><li>Barranquilla</li><li>Cartagena</li><li>Valledupar</li></ul></div>
        <div><h2 className="font-display text-lg font-bold uppercase">Contacto</h2><a href={WA} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm text-silver hover:text-primary-foreground">{PHONE} · WhatsApp</a></div>
      </div>
      <details className="mx-auto max-w-6xl px-4 pb-6 text-xs text-silver">
        <summary className="cursor-pointer">Créditos de las fotografías</summary>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {routes.flatMap((route) =>
            route.photos.map((photo) => (
              <li key={photo.src}>
                {route.c} — {photo.caption}; foto de{" "}
                <a
                  href={photo.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  {photo.author}
                </a>
                , licencia{" "}
                <a
                  href={photo.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  {photo.license}
                </a>
                .
              </li>
            )),
          )}
        </ul>
      </details>
      <p className="border-t border-primary-foreground/10 py-4 text-center text-xs text-silver">© {new Date().getFullYear()} Smart Transportadora. Todos los derechos reservados.</p>
    </footer>
  );
}
