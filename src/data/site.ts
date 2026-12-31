/**
 * Single source of company facts AND copy for both homepage versions.
 *
 * CONTENT RULE: every sentence and heading here is taken word-for-word from the
 * existing website (saiagencies.in – Home, About Us, Services, Contact Us pages,
 * checked against the 11-12-2026 WordPress backup) or from the client SEO plan
 * v3 ("Sai Agencies SEO Page Plan  (2).xlsx": titles, H1s, meta descriptions,
 * calls to action). Inner-page copy is in pages.ts.
 *
 * Per the SEO plan, no Payroll, PF, ESIC, PT or LWF wording may appear.
 * Do not add new marketing copy, numbers, clients or claims here unless the
 * client supplies them.
 *
 * Edits made to the site's wording (spelling / outdated figures only):
 *  - "GARDNING" -> "Gardening", "DATA DEGITIZATION" -> "Data Digitization",
 *    "filliing" -> "filling".
 *  - "Delivering excellence since 14+ years" uses the live year count
 *    (founded 2009) instead of the 2023 figure "14+".
 */

export const FOUNDED_YEAR = 2009;
/** Evaluated when the site is built/started (static page), so it updates on each deploy. */
export const CURRENT_YEAR = new Date().getFullYear();
export const YEARS_OF_EXPERIENCE = CURRENT_YEAR - FOUNDED_YEAR;

export const company = {
  name: "Sai Agencies",
  legalName: "Sai Agencies",
  /** Home hero heading. */
  tagline: "Empowering Maharashtrian Youth & Organizations",
  /** Header / footer strap line. */
  descriptor: "Sai Agencies – A leading HR Management company since 2009.",
  siteUrl: "https://saiagencies.in",
  email: "saiagencies.hr11@gmail.com",
  phones: [
    { label: "+91 9356486653", tel: "+919356486653" },
    { label: "+91 9422367406", tel: "+919422367406" },
  ],
  hours: "10 AM - 5 PM, Monday - Saturday",
  officeName: "Sai Agencies (Jalna)",
  address: {
    line1: "Shop no 2, First Floor, Suparkar Complex",
    line2: "Above Bank of India, Ambad Road",
    city: "Jalna",
    postalCode: "431203",
    region: "Maharashtra",
    country: "IN",
  },
  /** Map pin from the existing Contact Us page. */
  mapsEmbedUrl: "https://www.google.com/maps?q=19.820444,75.876389&z=16&output=embed",
  /** Digits only with country code, e.g. "919356486653". WhatsApp buttons stay hidden until the client confirms a number. */
  whatsapp: "" as string,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Suparkar+Complex+Ambad+Road+Jalna+431203",
  /** Candidate application form, copied from the existing site's uploads. */
  applicationForm: "/downloads/Application-Form.pdf",
  social: [
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100094502833496" },
    { name: "YouTube", href: "https://www.youtube.com/@SaiagenciesJalna" },
  ],
  motto: "Our motto is to create an ecosystem which is a win-win for recruiters and candidates.",
  mission: "To be the most aspiring brand for both companies & candidates.",
  /** Listed under "Vision" on the About Us page. */
  values: ["Goal", "Excellence", "Respect", "Passion", "Clarity", "Accountability"],
} as const;

export const primaryPhone = company.phones[0];

/** Homepage copy, word-for-word from saiagencies.in. */
export const copy = {
  hero: {
    welcome: "Welcome to Sai Agencies",
    /** H1 from the client SEO plan. */
    h1: "Manpower & Labour Supply Across India for Government & Private Sector",
    title: company.tagline,
    text: "Sai Agencies is a leading HR Management company since 2009.",
    headOffice: "Head office in Jalna, Maharashtra.",
    registerApply: "Job Seekers - Register & Apply",
    tags: ["Recruitments", "Trainings", "Placements"],
    discover: "Discover more",
    downloadForm: "Download Form",
  },
  registerApply: "Register & Apply",
  needHelp: "Need Help? Call us",
  whoWeAre: {
    eyebrow: "Who we are",
    title: "Leading HR Management company since 2009",
    text: "Equipped with a well-maintained database of resumes and possessing a team of high-end professionals, we have carved a niche for ourselves in the field with our recruitment services. Efficient manpower is the key to success for every organization. We stand for providing impeccable manpower services for our clients within the stipulated time frame.",
    /** About Us page, first sentence. */
    more: "SAI AGENCIES aims at providing a comprehensive suite of HR outsourcing solutions focusing on client requirements.",
    pullQuote: "Efficient manpower is the key to success for every organization.",
  },
  yearsLabel: "Years Experience",
  focus: [
    {
      title: "Focus on Clients",
      text: "We always strive to provide best resources to our clients after understanding their custom needs.",
    },
    {
      title: "Focus on Candidates",
      text: "Our unique assessment process helps to understand the core strengths of candidates which in turn helps in recruitment.",
    },
  ],
  connecting: {
    title: "Connecting aspiring candidates & businesses, for a greater impact.",
    text: "We treat our clients, candidates and each other with mutual respect and sensitivity, embracing individual diversity.",
  },
  serveDifferently: {
    title: "We are ready to serve you differently.",
    text: "Backed by a solid team of Skilled, Semi Skilled, Technical & Admin staffs we are well equipped to serve across Maharashtra state.",
  },
  workforce: ["Skilled", "Semi Skilled", "Technical", "Admin"],
  services: {
    eyebrow: "What we offer",
    title: "Our Services",
    text: "Our commitment to quality HR management services is the outcome of the stringent process of recruitment carried out by a highly experienced and expert team.",
  },
  serviceLines: {
    eyebrow: "Services",
    title: "Developing solutions for the future.",
    text: "We help you to solve your problems.",
  },
  excellence: {
    title: `Delivering excellence since ${YEARS_OF_EXPERIENCE}+ years`,
    text: "We work with a single point agenda of empowering the Maharashtrian youth by connecting them with organizations of repute where their talents will be fully utilized.",
  },
  process: {
    title: "Recruitment Process",
    text: "Our unique methodology for the recruitment of the right professional for the right job profile comprises of the following stages:",
  },
  values: { title: "Our value", vision: "Vision", mission: "Mission", motto: "Motto" },
  coverage: {
    eyebrow: "Contact Details",
    title: company.officeName,
    text: "Please feel free to get in touch for any queries.",
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Contact our team",
    text: "For any queries or suggestions please feel free to get in touch with our team.",
    button: "Contact Us",
    formTitle: "Contact Us",
    formText: "Please share your details by filling up the below form and our team will reach you out ASAP.",
    emailUs: "Email us",
    callUs: "Call us",
  },
} as const;

/** Section links used only by the archived Version 1 concept. The live menu is in navigation.ts. */
export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact Us", href: "#contact" },
] as const;

export type ServiceIcon = "hardhat" | "clock" | "briefcase" | "landmark" | "search" | "users";

export type Service = {
  id: string;
  title: string;
  description: string;
  /** Short items split from the Services page lists (used as tags). */
  points: string[];
  href: string;
  icon: ServiceIcon;
  image: string;
  imageAlt: string;
};

/**
 * Homepage services. The first three are the new pages from the SEO plan (text
 * from their meta descriptions); the rest are the existing site's services.
 * The three payroll services were removed as the SEO plan requires.
 */
export const services: Service[] = [
  {
    id: "manpower-supply",
    title: "Manpower Supply Agency",
    description: "Sai Agencies supplies contract manpower to Government and Private sector clients across India.",
    points: [...copy.workforce],
    href: "/manpower-supply-agency/",
    icon: "users",
    image: "/images/engineering-team.webp",
    imageAlt: "Technical workers in safety helmets at a work site",
  },
  {
    id: "labour-supply",
    title: "Labour Supply Services",
    description:
      "Hire skilled, semi-skilled and unskilled labour on contract from Sai Agencies. Labour supply for Government and Private projects across India.",
    points: [],
    href: "/labour-supply-services/",
    icon: "hardhat",
    image: "/images/workforce-technicians.webp",
    imageAlt: "Workers in hard hats installing industrial equipment",
  },
  {
    id: "government-manpower",
    title: "Manpower Supply for Government Departments",
    description: "Manpower and labour supply for government departments and public bodies.",
    points: [],
    href: "/government-manpower-supply/",
    icon: "landmark",
    image: "/images/site-supervisor.webp",
    imageAlt: "Site supervisor in a hard hat holding a clipboard",
  },
  {
    id: "temporary-labor",
    title: "Temporary Labor",
    description: "Temporary employees are hired to assist employers to meet business demands.",
    points: ["Project basis", "Part-time basis", "Contractual basis"],
    href: "/services/#temporary-labor",
    icon: "clock",
    image: "/images/factory-floor.webp",
    imageAlt: "Factory floor team of temporary workers",
  },
  {
    id: "recruitment-process",
    title: "Recruitment Process",
    description:
      "Our unique methodology for the recruitment of the right professional for the right job profile comprises of the following stages:",
    points: [],
    href: "/services/#recruitment-process",
    icon: "search",
    image: "/images/job-interview.webp",
    imageAlt: "Recruiter interviewing a job candidate",
  },
  {
    id: "recruitment-capability",
    title: "Recruitment Capability",
    description:
      "Working together with our clients, we evaluate the situation and determine a search strategy for finding the best candidate.",
    points: [],
    href: "/services/#recruitment-capability",
    icon: "briefcase",
    image: "/images/office-team.webp",
    imageAlt: "HR team in a planning meeting",
  },
];

export type ServiceLineIcon =
  | "sparkles"
  | "shield"
  | "shirt"
  | "sprout"
  | "utensils"
  | "calendar"
  | "keyboard"
  | "folder"
  | "parking";

/** Service list from the Services page (spelling corrected, see note at top). */
export const serviceLines: { title: string; icon: ServiceLineIcon; image?: string }[] = [
  { title: "House Keeping", icon: "sparkles" },
  { title: "Security Guard", icon: "shield" },
  { title: "Laundry", icon: "shirt" },
  { title: "Gardening", icon: "sprout" },
  { title: "Canteen", icon: "utensils" },
  { title: "Event Management", icon: "calendar" },
  { title: "Data Entry / Data Digitization", icon: "keyboard", image: "/images/office-team.webp" },
  { title: "Document Management Solutions", icon: "folder" },
  { title: "Parking Services", icon: "parking" },
];

export type ProcessIcon = "clipboard" | "search" | "check" | "medical" | "list" | "travel";

/** The six recruitment stages from the Services page, word-for-word. */
export const processSteps: { text: string; icon: ProcessIcon }[] = [
  { text: "Close encounter with the clients to determine their exact requisites for the job profile", icon: "clipboard" },
  { text: "Browsing through our all embracing database of candidates for the selection of the right match", icon: "search" },
  { text: "Screening the candidates on the basis of skills, behaviour and on other parameters", icon: "check" },
  { text: "Proper medical examination of the candidates at authorized centres", icon: "medical" },
  { text: "Timely accomplishment of all the recruitment procedures by following protocols", icon: "list" },
  {
    text: "Handling ticketing along with other travel documents so that the candidates reach the other end comfortably and on time",
    icon: "travel",
  },
];

/**
 * Client testimonials. The existing website and supplied assets contain none,
 * so this list is intentionally empty. Add approved testimonials here and the
 * testimonial cards will render automatically.
 */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];
