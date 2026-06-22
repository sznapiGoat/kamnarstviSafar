export const company = {
  owner: "Michal Šafář",
  name: "Kamnářství & Kominictví",
  founded: 1990,
  tagline: "Krby, kachlová kamna a komíny – řemeslo s tradicí od roku 1990.",
  phone: "+420 733 573 507",
  phoneHref: "tel:+420733573507",
  email: "safarmichal@gmail.com",
  address: {
    street: "Horní Újezd 78",
    city: "753 53 Všechovice",
    country: "Česká republika",
  },
  mapsQuery: "Horní Újezd 78, 753 53 Všechovice",
} as const;

export const navLinks = [
  { href: "#sluzby", label: "Služby" },
  { href: "#o-nas", label: "O nás" },
  { href: "#galerie", label: "Galerie" },
  { href: "#cenik", label: "Ceník" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const aboutText =
  "Naše firma byla založena roku 1990, ale její historie zasahuje do hluboké minulosti. Nabízíme mnoho druhů litinových i plechových krbových vložek. Dodáváme také náhradní díly ke kamnům, krbům a sporákům. Máme k dispozici kachle mnoha druhů, vzorů i barev a jsme schopni vyrobit kachle podle veškerých starých historických kachlů. Nabízíme práci klasickým způsobem i moderní technikou. Stavby provádíme od návrhu až po konečnou realizaci.";

export type IconName =
  | "flame"
  | "wrench"
  | "cooking"
  | "factory"
  | "history"
  | "ruler"
  | "package"
  | "brush"
  | "wind"
  | "sparkles"
  | "camera"
  | "search"
  | "footprints"
  | "scissors"
  | "messages"
  | "hammer";

export type Service = {
  title: string;
  desc: string;
  icon: IconName;
};

export const kamnarstviServices: Service[] = [
  {
    title: "Krby a krbová kamna",
    desc: "Stavba krbů, kachlových, teplovodních i teplovzdušných krbů a krbových kamen na míru.",
    icon: "flame",
  },
  {
    title: "Kachlová kamna a topidla",
    desc: "Kachlová kamna a topidla, která dokáží vyhřát celý dům. Jedny kamna a teplo všude.",
    icon: "factory",
  },
  {
    title: "Sporáky",
    desc: "Kachlové sporáky i sporáky selského typu – klasické řešení do moderní i venkovské kuchyně.",
    icon: "cooking",
  },
  {
    title: "Pece na pizzu a chleba",
    desc: "Stavba pecí na pizzu a chleba pro zahradu i interiér, postavené podle vašich představ.",
    icon: "ruler",
  },
  {
    title: "Opravy a restaurování",
    desc: "Opravy krbů a kamen, restaurování historických kamen a výroba replik kachlových kamen.",
    icon: "history",
  },
  {
    title: "Návrhy a realizace",
    desc: "Návrhy a projekty krbů a kachlových kamen – od prvního nákresu až po konečnou realizaci.",
    icon: "wrench",
  },
  {
    title: "Krbové vložky z katalogu",
    desc: "Prodej litinových i plechových krbových vložek z katalogu a dodávka náhradních dílů.",
    icon: "package",
  },
  {
    title: "Rámečky a dvířka na míru",
    desc: "Dodávka a montáž rámečků s dvířky do otevřených krbů, vyrobených přesně na míru.",
    icon: "brush",
  },
];

export const kominictviServices: Service[] = [
  {
    title: "Stavba a opravy komínů",
    desc: "Stavba nových komínů i opravy stávajících spalinových cest dle platných norem.",
    icon: "factory",
  },
  {
    title: "Čištění komínů",
    desc: "Pravidelné čištění komínů a spalinových cest pro bezpečný a hospodárný provoz.",
    icon: "wind",
  },
  {
    title: "Vložkování komínů",
    desc: "Vložkování komínů pro tuhá, kapalná i plynná paliva pro vyšší účinnost a bezpečnost.",
    icon: "sparkles",
  },
  {
    title: "Prohlídka kamerou",
    desc: "Kontrola komínu kamerou pro odhalení trhlin, netěsností a usazenin uvnitř průduchu.",
    icon: "camera",
  },
  {
    title: "Odstranění dehtu frézou",
    desc: "Odstranění dehtu komínovou frézou tam, kde běžné čištění nestačí.",
    icon: "search",
  },
  {
    title: "Komínové lávky",
    desc: "Montáž komínových lávek a doplňků pro bezpečný přístup ke komínu na střeše.",
    icon: "footprints",
  },
  {
    title: "Poradenství a posudky",
    desc: "Poradenská a konzultační činnost, zpracování odborných studií a posudků.",
    icon: "messages",
  },
];

export const zednictviServices: Service[] = [
  {
    title: "Zednické práce",
    desc: "Doplňkové zednické práce navazující na stavby krbů, kamen a komínů.",
    icon: "hammer",
  },
  {
    title: "Kompletní realizace",
    desc: "Postaráme se o vše od přípravy podkladu po finální začištění, abyste nemuseli řešit více řemesel.",
    icon: "wrench",
  },
];

export type PriceItem = { label: string; price: string };

export const priceList: PriceItem[] = [
  { label: "Kontrola a čištění komína – tuhá paliva", price: "1 100 Kč" },
  { label: "Kontrola a čištění komína – plynná paliva", price: "900 Kč" },
  { label: "Konzultace za započatou hodinu", price: "1 000 Kč" },
  { label: "Doprava za 1 km", price: "12 Kč" },
];

export const gallery = [
  { id: "photo-1513694203232-719a280e022f", alt: "Útulný krb s ohněm v interiéru" },
  { id: "photo-1542367592-8849eb950fd8", alt: "Hořící oheň v krbu zblízka" },
  { id: "photo-1507089947368-19c1da9775ae", alt: "Kachlová kamna v obytné místnosti" },
  { id: "photo-1484101403633-562f891dc89a", alt: "Detail plamenů v kamnech" },
  { id: "photo-1449844908441-8829872d2607", alt: "Venkovský dům s komínem" },
  { id: "photo-1600585154340-be6161a56a0c", alt: "Moderní interiér s krbem" },
  { id: "photo-1505691938895-1758d7feb511", alt: "Teplý obývací pokoj" },
  { id: "photo-1574739782594-db4ead022697", alt: "Naskládané dřevo u kamen" },
] as const;

export const heroImage = "photo-1493857671505-72967e2e2760";
export const aboutImage = "photo-1469022563428-aa04fef9f5a2";

export function unsplash(id: string, w = 1200, q = 70) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}
