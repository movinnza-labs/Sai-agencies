/**
 * Titles and meta descriptions are verbatim from the client SEO plan v3.
 * Pages with a client PDF take all their text from client-content.json (see client-pages.ts).
 * Body copy is word-for-word from the existing saiagencies.in pages.
 *
 * Edits to the site's wording (spelling / template leftovers only):
 *  - "To manage significance employee" -> "To manage significant employee"
 *  - "Benefits Administration been a very" -> "Benefits Administration has been a very"
 *  - "quality services s the outcome" -> "quality services is the outcome"
 *  - "The efforts of the Management team to play" -> "The efforts of the Management team play"
 *  - "At First Recruitment Group we work hard" -> "We work hard" (another company's name)
 * Payroll sentences were left out, as the SEO plan requires.
 */
import { jobs } from "./jobs";
import { company, copy } from "./site";

export type PageSeo = { path: string; title: string; description: string; /** Only for pages without a client PDF; the others take it from client-content.json. */ h1?: string };

export const seo = {
  home: {
    path: "/",
    title: "Manpower & Labour Supply Agency in India | Sai Agencies",
    description:
      "Sai Agencies supplies manpower and labour on contract to Government and Private sector clients across India. Head office in Jalna, Maharashtra. Get a quote.",
  },
  services: {
    path: "/services/",
    title: "Manpower Outsourcing & Labour Supply Services | Sai Agencies",
    description:
      "Manpower outsourcing and labour supply services from Sai Agencies for Government and Private sector clients. See how contract manpower supply works.",
    h1: "Manpower Outsourcing & Labour Supply Services",
  },
  about: {
    path: "/about-us/",
    title: "About Us | Sai Agencies",
    description:
      "About Sai Agencies, a manpower and labour supply agency in Jalna, Maharashtra, serving Government and Private sector clients.",
    h1: "About Sai Agencies",
  },
  contact: {
    path: "/contact-us/",
    title: "Contact Us | Sai Agencies",
    description:
      "Contact Sai Agencies, Jalna, Maharashtra. Hire manpower or labour, or ask about jobs. Call, WhatsApp or send an enquiry.",
    h1: "Contact Us",
  },
  /** The plan gives no description for Gallery or Privacy Policy, so existing site lines are used. */
  gallery: {
    path: "/gallery/",
    title: "Gallery | Sai Agencies",
    description: "Sai Agencies is a leading HR Management company since 2009. Strategic advisers for excellence.",
    h1: "Gallery",
  },
  privacy: {
    path: "/privacy-policy/",
    title: "Privacy Policy | Sai Agencies",
    description:
      "This privacy policy sets out how “Sai Agencies” uses and protects any information that you give “Sai Agencies” when you use this website.",
    h1: "Privacy Policy",
  },
  labour: {
    path: "/labour-supply-services/",
    title: "Labour Supply Services Across India | Sai Agencies",
    description:
      "Hire skilled, semi-skilled and unskilled labour on contract from Sai Agencies. Labour supply for Government and Private projects across India. Get a quote.",
  },
  manpower: {
    path: "/manpower-supply-agency/",
    title: "Manpower Supply Company in India | Sai Agencies",
    description:
      "Sai Agencies supplies contract manpower to Government and Private sector clients across India. Head office in Jalna, Maharashtra. Request manpower today.",
  },
  government: {
    path: "/government-manpower-supply/",
    title: "Manpower Supply for Government Departments | Sai Agencies",
    description:
      "Manpower and labour supply for government departments and public bodies. Sai Agencies, Jalna, Maharashtra. Send a proposal or tender enquiry.",
  },
  mumbai: {
    path: "/manpower-consultancy-mumbai/",
    title: "Manpower Consultancy in Mumbai | Sai Agencies",
    description:
      "Manpower consultancy in Mumbai for contract manpower and labour supply to companies and government bodies. Sai Agencies. Request manpower today.",
  },
  pune: {
    path: "/manpower-consultancy-pune/",
    title: "Manpower Consultancy in Pune | Sai Agencies",
    description:
      "Manpower consultancy in Pune for contract manpower and labour supply to industrial units. Sai Agencies. Request manpower or get a quote today.",
  },
  jobSeekers: {
    path: "/job-seekers/",
    title: "Jobs Across India - Register & Apply | Sai Agencies",
    description:
      "Looking for a job? Register with Sai Agencies and apply for skilled, semi-skilled and unskilled jobs in Government and Private projects across India.",
  },
  register: {
    path: "/job-seekers/register/",
    title: "Register for Jobs Online | Sai Agencies",
    description:
      "Register your details online with Sai Agencies for jobs across India. Share your skill, experience and preferred location and we will contact you.",
  },
  jobs: {
    path: "/jobs/",
    title: "Current Job Openings Across India | Sai Agencies",
    description:
      "See current job openings with Sai Agencies across India. Check role, location and salary, then apply online or on WhatsApp in a few minutes.",
  },
  jobContact: {
    path: "/job-seekers/contact/",
    title: "Contact Sai Agencies for Jobs | Jalna, Maharashtra",
    description:
      "Contact Sai Agencies, Jalna, Maharashtra about jobs. Call or WhatsApp us, or send a short enquiry about current openings and registration.",
  },
} as const satisfies Record<string, PageSeo>;

/** Calls to action from the SEO plan. */
export const cta = {
  quote: { title: "Request manpower / Get a quote", subject: "Request manpower / Get a quote" },
  proposal: { title: "Request a proposal / tender enquiry", subject: "Request a proposal / tender enquiry" },
  requestManpower: "Request manpower",
  requestProposal: "Request a proposal",
  registerApply: "Register / Apply now",
  submitRegistration: "Submit registration",
  applyNow: "Apply now",
  noOpenings: "Register and we will call you",
} as const;

/**
 * SEO plan H1 and call to action for each page with client text. The H1 itself comes from the client's document,
 * so the plan's version is the line above the closing heading; the call to action is the form's title.
 */
export const planForm = {
  home: { heading: "Manpower & Labour Supply Across India for Government & Private Sector", form: cta.quote.title },
  manpower: { heading: "Manpower Supply Agency for Government & Private Sector", form: cta.quote.title },
  labour: { heading: "Labour Supply Contractor for Government & Private Projects", form: cta.quote.title },
  government: { heading: "Manpower & Labour Supply for Government Departments", form: cta.proposal.title },
  mumbai: { heading: "Manpower & Labour Supply in Mumbai", form: cta.quote.title },
  pune: { heading: "Manpower & Labour Supply in Pune", form: cta.quote.title },
  jobSeekers: { heading: "Find a Job with Sai Agencies", form: cta.registerApply },
  register: { heading: "Register Your Details for Jobs Across India", form: cta.registerApply },
  jobs: { heading: "Current Job Openings - Apply Now", form: jobs.length ? cta.registerApply : cta.noOpenings },
  jobContact: { heading: "Contact Us About Jobs", form: "Send us a message" },
} as const;

const aboutTeam =
  "Our commitment to quality services is the outcome of the stringent process of recruitment carried out by a highly experienced and expert team. The efforts of the Management team play a significant role in achieving this goal. It is our incessant commitment to technology that enables us to keep the resources at our fingertips thereby reducing the time consumption. Our vast resume databank comprises customer reviews on the resumes which reduce the risk on the part of the clients.";

export const inner = {
  about: {
    intro: "Connecting businesses and aspiring candidates for greater impact.",
    paragraphs: [
      "SAI AGENCIES aims at providing a comprehensive suite of HR outsourcing solutions focusing on client requirements. To manage significant employee benefits investment in today’s competitive business environment is the key to any organization’s success. We at SAI AGENCIES, assure our best services ensuring results expected from these benefit plans increasing manifolds.",
      "Benefits Administration has been a very expensive affair, companies require specialized employee benefit services that are economical and result in satisfaction. With the latest technological solutions and innovative processes, we manage the entire range of HR management or benefits administration.",
      copy.whoWeAre.text,
    ],
    team: aboutTeam,
    career:
      "SAI AGENCIES offers the opportunity to choose a career path suited to your core competence. As an organization, we believe that every individual is unique and possesses distinct skills which are best suited for a particular job profile.",
    values: [
      {
        title: "Goal",
        text: "We work hard to achieve our goals, we adapt to our clients & market changing needs to make sure of business growth, success and happiness.",
      },
      {
        title: "Excellence",
        text: "We will always deliver what we promise, while working to the highest quality standard. We do not promise what we cannot deliver. We over-deliver where possible.",
      },
      {
        title: "Respect",
        text: "We treat our clients, candidates and each other with mutual respect and sensitivity, embracing individual diversity.",
      },
      {
        title: "Passion",
        text: "We are passionate about recruitment showing enthusiasm, energy and an understanding of our client and candidate needs.",
      },
      {
        title: "Clarity",
        text: "We ensure clear communication in everything we do. We encourage the open exchange of ideas, opinions and views related to the business.",
      },
      {
        title: "Accountability",
        text: "We accept responsibility for our actions. We use experience and good judgement to support the business.",
      },
    ],
  },
  /** Services page: "Temporary Labor". */
  temporary: {
    title: "Temporary Labor",
    paragraphs: [
      "Temporary employees are hired to assist employers to meet business demands.",
      "Could also be as a substitute for a permanent employee.",
    ],
    points: ["Project basis", "Part-time basis", "Contractual basis"],
  },
  /** Services page: staffing sentences, without the payroll ones. */
  staffing: [
    "Our innovative Staffing and HR Resources solutions are tailored to enable organizations meet the challenges of today's fast changing business environment. Our consultants are highly skilled and well versed in particular industry sectors enabling them to have a thorough understanding of the assignments.",
    "We help clients by sourcing staff, sometimes at a very short notice. Also should you decide to engage the temporary on a permanent basis, we have the conversion scheme.",
    "Our focus is on raising productivity through improved quality, efficiency as well as cost-reduction, thus enabling the customer to concentrate on its core business activities. With SAI AGENCIES being your staffing partner, you would be able to benefit from the valuable and cost-effective measure, thus allowing you to exercise greater flexibility through economic highs and lows.",
  ],
  capability: {
    title: "Recruitment Capability",
    items: [
      {
        title: "Strategy",
        text: "Working together with our clients, we evaluate the situation and determine a search strategy for finding the best candidate. An important aspect to this process is a clear understanding of the client’s culture, the position, responsibilities and necessary qualifications needed to do justice to the position. Once the profile is developed, we define our search strategy, including target sectors, companies as well as levels which result in finding the best person for the job.",
      },
      {
        title: "Candidate Identification and Assessment",
        text: "We conduct preliminary research for developing an initial candidate list. We contact, meet, assess and validate a short list of potential candidates through telephonic and personal interviews. Our team then prepares a confidential candidate assessment report, which is then presented to the client for review. When the client is ready to proceed on the list, our team assists with coordinating the interviews as well as taking & incorporating regular feedback.",
      },
    ],
  },
  contact: {
    intro: "Please feel free to get in touch for any queries.",
    formTitle: "Send us a message",
    hire: "I want to hire manpower",
    job: "I am looking for a job",
  },
  gallery: { intro: "Strategic advisers for excellence." },
  /** Three steps named in the SEO plan. */
  jobSteps: [
    { title: "Register", text: "Share your skill, experience and preferred location and we will contact you.", href: "/job-seekers/register/" },
    { title: "Apply", text: "Check role, location and salary, then apply online.", href: "/jobs/" },
    { title: "Get placed", text: copy.focus[1].text, href: "/job-seekers/contact/" },
  ],
} as const;

export const galleryImages: { src: string; alt: string }[] = [
  { src: "/images/workforce-technicians.webp", alt: "Workers in hard hats installing industrial equipment" },
  { src: "/images/factory-floor.webp", alt: "Team at work on a factory floor" },
  { src: "/images/site-supervisor.webp", alt: "Site supervisor in a hard hat holding a clipboard" },
  { src: "/images/engineering-team.webp", alt: "Technical workers in safety helmets at a work site" },
  { src: "/images/textile-worker.webp", alt: "Factory worker operating a machine" },
  { src: "/images/job-interview.webp", alt: "Recruiter interviewing a job candidate" },
  { src: "/images/factory-worker.webp", alt: "Factory employee on the production floor" },
  { src: "/images/office-team.webp", alt: "Team in a planning meeting" },
];

/** Existing Privacy Policy page, word-for-word. */
export const privacy: { heading?: string; body: (string | string[])[] }[] = [
  {
    body: [
      "This privacy policy sets out how “Sai Agencies” uses and protects any information that you give “Sai Agencies” when you use this website.",
      "“Sai Agencies” is committed to ensuring that your privacy is protected. Should we ask you to provide certain information by which you can be identified when using this website, then you can be assured that it will only be used in accordance with this privacy statement.",
      "“Sai Agencies” may change this policy from time to time by updating this page. You should check this page from time to time to ensure that you are happy with any changes. This policy is effective from 1st July-2023.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "We may collect the following information:",
      [
        "Name and job title",
        "Contact information including email address",
        "Demographic information such as post code, preferences and interests",
        "Other information relevant to customer surveys and/or offers",
      ],
    ],
  },
  {
    heading: "What we do with the information we gather",
    body: [
      "We require this information to understand your needs and provide you with a better service, and in particular for the following reasons:",
      [
        "Internal record keeping.",
        "We may use the information to improve our products and services.",
        "We may periodically send promotional email about new products, special offers or other information which we think you may find interesting using the email address which you have provided.",
        "From time to time, we may also use your information to contact you for market research purposes. We may contact you by email, phone, fax or mail.",
        "We may use the information to customise the website according to your interests.",
      ],
    ],
  },
  {
    heading: "Security",
    body: [
      "We are committed to ensuring that your information is secure. In order to prevent unauthorised access or disclosure we have put in place suitable physical, electronic and managerial procedures to safeguard and secure the information we collect online.",
    ],
  },
  {
    heading: "How we use cookies",
    body: [
      "A cookie is a small file which asks permission to be placed on your computer’s hard drive. Once you agree, the file is added and the cookie helps analyse web traffic or lets you know when you visit a particular site. Cookies allow web applications to respond to you as an individual. The web application can tailor its operations to your needs, likes and dislikes by gathering and remembering information about your preferences.",
      "We use traffic log cookies to identify which pages are being used. This helps us analyse data about web page traffic and improve our website in order to tailor it to customer needs. We only use this information for statistical analysis purposes and then the data is removed from the system.",
      "Overall, cookies help us provide you with a better website, by enabling us to monitor which pages you find useful and which you do not. A cookie in no way gives us access to your computer or any information about you, other than the data you choose to share with us.",
      "You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. This may prevent you from taking full advantage of the website.",
    ],
  },
  {
    heading: "Links to other websites",
    body: [
      "Our website may contain links to enable you to visit other websites of interest easily. However, once you have used these links to leave our site, you should note that we do not have any control over that other website. Therefore, we cannot be responsible for the protection and privacy of any information which you provide whilst visiting such sites and such sites are not governed by this privacy statement. You should exercise caution and look at the privacy statement applicable to the website in question.",
    ],
  },
  {
    heading: "Controlling your personal information",
    body: [
      "You may choose to restrict the collection or use of your personal information in the following ways:",
      [
        "Whenever you are asked to fill in a form on the website, look for the box that you can click to indicate that you do not want the information to be used by anybody for direct marketing purposes",
        `If you have previously agreed to us using your personal information for direct marketing purposes, you may change your mind at any time by writing to or emailing us at ${company.email}`,
      ],
      "We will not sell, distribute or lease your personal information to third parties unless we have your permission or are required by law. We may use your personal information to send you promotional information about third parties which we think you may find interesting if you tell us that you wish this to happen.",
      "If you believe that any information we are holding on you is incorrect or incomplete, please write to or email us as soon as possible, at the above address. We will promptly correct any information found to be incorrect.",
    ],
  },
];
