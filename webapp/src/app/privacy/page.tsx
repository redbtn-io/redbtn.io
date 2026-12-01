import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | redbtn",
  description:
    "How REDBTN LLC collects, uses, shares and protects personal information across redbtn websites, apps and services.",
  openGraph: {
    title: "Privacy Policy | redbtn",
    description:
      "How REDBTN LLC collects, uses, shares and protects personal information across redbtn websites, apps and services.",
    url: "https://redbtn.io/privacy",
  },
};

const EFFECTIVE_DATE = "November 30, 2026";
const CONTACT_EMAIL = "george@redbtn.io";

type Block = string | { list: string[] };

interface Section {
  id: string;
  title: string;
  body: Block[];
}

const SECTIONS: Section[] = [
  {
    id: "who-we-are",
    title: "1. Who we are",
    body: [
      'redbtn is operated by REDBTN LLC, a New York limited liability company ("redbtn", "we", "us"). This policy explains how we handle personal information when you visit redbtn.io or any of its subdomains, sign in to a redbtn account, or use a redbtn app, API, command line tool, desktop or browser connector, or hosted service (together, the "Services").',
      "Some Services have their own privacy notice. Where one does, that notice applies to that Service and this policy covers everything else.",
    ],
  },
  {
    id: "processor",
    title: "2. When we act for a client organization",
    body: [
      "Businesses and other organizations use redbtn to run their own apps, sites, workspaces and white-label deployments. When we process personal information on behalf of one of those organizations, that organization decides how the information is used and we act as its service provider (a \"processor\" under laws such as the GDPR). In that case the organization's own privacy notice governs, and requests about that information should go to the organization. We will help it respond.",
    ],
  },
  {
    id: "collect",
    title: "3. Information we collect",
    body: [
      "We collect only what we need to run the Services. Depending on what you use, this can include:",
      {
        list: [
          "Account information: your name, email address, profile picture and organization, and the sign-in method you use. We support emailed sign-in links, sign-in with providers such as Google or Apple, and passkeys where offered. We do not receive your password for those providers.",
          "Content you provide: messages, prompts, files, documents, recordings, code, app configurations and anything else you submit to or create in the Services, including AI-generated output.",
          "Connected account data: if you connect a third-party account (for example Google, GitHub or Discord), the data you authorize us to access from it. See section 6 for Google.",
          "Payment information: if you buy something, our payment processor Stripe collects your card or bank details. We receive limited details such as the card brand, last four digits, billing address and transaction history. We do not store full card numbers.",
          "Communications: messages you send us, such as support requests or contact form submissions.",
          "Technical and usage information: IP address, browser and device type, operating system, pages and features used, timestamps, error reports and similar logs generated when you use the Services.",
          "Cookies and similar technologies: see section 8.",
        ],
      },
    ],
  },
  {
    id: "use",
    title: "4. How we use information",
    body: [
      {
        list: [
          "To provide, operate and maintain the Services, including signing you in and keeping you signed in.",
          "To carry out what you ask, such as running an AI request, processing or redacting a document, building and hosting an app, or scanning code.",
          "To process payments, manage subscriptions and send receipts.",
          "To send service messages, such as sign-in links, security alerts, and notices about changes to the Services or this policy.",
          "To secure the Services, prevent fraud and abuse, debug problems and enforce our terms.",
          "To understand how the Services are used so we can improve them.",
          "To comply with law and respond to lawful requests.",
        ],
      },
      "We do not sell personal information, and we do not share it for cross-context behavioral advertising. We do not use your content to show you ads.",
    ],
  },
  {
    id: "ai",
    title: "5. AI features",
    body: [
      "Some features send your prompts, files and related context to an AI model to produce a response. Those models may run on our own infrastructure or be provided by third-party model providers that process the request on our behalf. We send only what a request needs.",
      "We do not use your content to train generally available AI models. Where we use third-party model providers, we use their business or API offerings, which do not use that content to train their models under their terms.",
      "AI output can be wrong. Review it before you rely on it.",
    ],
  },
  {
    id: "google",
    title: "6. Google user data",
    body: [
      "Some Services let you connect a Google account, for example to sign in, to work with your Gmail, Calendar or Drive, or to back up data to your own Drive. We request only the access the feature you turned on needs, and Google shows you that access before you approve it.",
      "redbtn's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy (https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements. In particular:",
      {
        list: [
          "We use Google user data only to provide and improve the user-facing features you chose to use, in the way the feature describes.",
          "We do not use Google user data for advertising, including retargeting or personalized or interest-based ads.",
          "We do not sell Google user data.",
          "We do not transfer Google user data to others except as needed to provide or improve those features, to comply with law, for security, or as part of a merger, acquisition or sale of assets with notice to you.",
          "We do not allow humans to read Google user data unless you give us permission for specific messages or files, it is needed for security purposes such as investigating abuse, it is needed to comply with law, or the data is aggregated and anonymized for internal operations.",
          "We do not use Google user data, including data from Google Workspace APIs, to develop, improve or train generalized or non-personalized AI or machine learning models.",
        ],
      },
      "You can disconnect a Google account at any time in the Service you connected it to, or at https://myaccount.google.com/permissions. Once access is revoked we can no longer reach your Google data, and you can ask us to delete any of it we stored.",
    ],
  },
  {
    id: "share",
    title: "7. How we share information",
    body: [
      "We share personal information only as described here:",
      {
        list: [
          "Service providers that help us run the Services, under contracts that limit their use of the information to that work. These include Stripe for payments, Google Workspace for email delivery, AI model providers for AI features, and network, DNS and security providers.",
          "Services you connect or direct us to share with, such as an integration you enable or a workspace you share with another person or organization.",
          "Your organization, if your account is managed by one. Its administrators may be able to see and manage your account and content.",
          "Legal and safety reasons: when we believe in good faith that disclosure is required by law or needed to protect the rights, property or safety of redbtn, our users or others.",
          "Business transfers: as part of a merger, acquisition, financing or sale of assets, subject to this policy.",
          "With your consent, or at your direction.",
        ],
      },
      "Most of the Services are hosted on infrastructure that redbtn operates itself in the United States.",
    ],
  },
  {
    id: "cookies",
    title: "8. Cookies, analytics and logs",
    body: [
      "We use cookies and similar storage that are needed for the Services to work, such as the session cookie that keeps you signed in across redbtn sites and settings like your theme. We keep server and application logs for operations, security and debugging. We do not use third-party advertising cookies. You can block cookies in your browser, but parts of the Services, including sign-in, will not work without them.",
    ],
  },
  {
    id: "retention",
    title: "9. How long we keep information",
    body: [
      "We keep personal information for as long as your account is active or as needed to provide the Services, and then delete or anonymize it, unless we need to keep it longer to meet legal, tax or accounting obligations, resolve disputes, or enforce agreements. Logs and backups are kept for limited periods and are overwritten on a rolling basis. Some features keep content for a shorter, feature-specific period, and documents uploaded for processing are not kept longer than the feature needs. When you delete content or your account, it is removed from active systems promptly and from backups as they expire.",
    ],
  },
  {
    id: "security",
    title: "10. Security",
    body: [
      "We use administrative, technical and physical safeguards designed to protect personal information, including encryption in transit, access controls, private networking between our servers, and limited access by personnel. No system is perfectly secure, and we cannot guarantee the security of information. If we learn of a breach that affects your personal information, we will notify you as required by law.",
    ],
  },
  {
    id: "rights",
    title: "11. Your choices and rights",
    body: [
      "Depending on where you live, you may have the right to access, correct, delete or receive a copy of your personal information, to object to or restrict certain processing, to withdraw consent, and to opt out of the sale or sharing of personal information (we do not sell or share it). California residents have these rights under the CCPA, and people in the European Economic Area, the United Kingdom and Switzerland have them under the GDPR and similar laws.",
      `To make a request, email ${CONTACT_EMAIL}. We will verify your request using information associated with your account, and respond within the time the law requires. You can use an authorized agent where the law allows. We will not discriminate against you for exercising your rights. If you are in the EEA or UK, you may also complain to your local data protection authority.`,
      "Where the GDPR applies, we process personal information to perform our contract with you, for our legitimate interests in running, securing and improving the Services, to comply with legal obligations, and with your consent where we ask for it.",
      "You can unsubscribe from any non-essential email using the link in it. We will still send service messages such as sign-in links and security notices.",
    ],
  },
  {
    id: "children",
    title: "12. Children",
    body: [
      "The Services are not directed to children under 13, or under 16 where local law sets a higher age, and we do not knowingly collect personal information from them. If you believe a child has given us personal information, contact us and we will delete it.",
    ],
  },
  {
    id: "transfers",
    title: "13. International transfers",
    body: [
      "redbtn is based in the United States and processes information there. Some service providers may process it in other countries. Where the law requires, we use appropriate safeguards for transfers, such as standard contractual clauses.",
    ],
  },
  {
    id: "changes",
    title: "14. Changes to this policy",
    body: [
      "We may update this policy. We will post the new version here with a new effective date, and if a change is material we will give notice, for example by email or in the Services, before it takes effect.",
    ],
  },
  {
    id: "contact",
    title: "15. Contact us",
    body: [
      `Questions or requests about privacy: ${CONTACT_EMAIL}.`,
      "Mail: REDBTN LLC, 3 Hampton Place, Freeport, NY 11520, United States.",
    ],
  },
];

const URL_RE = /(https?:\/\/[^\s)]+[^\s).,])|([a-z0-9.]+@redbtn\.io)/gi;

function linkify(text: string) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(URL_RE)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    const value = m[0];
    const href = value.includes("@") ? `mailto:${value}` : value;
    parts.push(
      <a key={i} href={href} className="break-words text-accent-text underline underline-offset-2 hover:text-accent">
        {value}
      </a>,
    );
    last = i + value.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function PrivacyPage() {
  return (
    <main className="legal-route min-h-screen overflow-x-clip bg-background text-text-primary">
      <div className="mx-auto w-full max-w-3xl px-5 pb-16 pt-6 sm:px-8 lg:pb-24 lg:pt-8">
        <header className="flex items-center justify-between gap-6">
          <Link href="/" className="group inline-flex items-center gap-3" aria-label="redbtn home">
            <Image
              src="/redbtn-logo.png"
              alt="redbtn"
              width={56}
              height={56}
              priority
              className="h-12 w-12 drop-shadow-lg transition-transform group-hover:scale-105 sm:h-14 sm:w-14"
            />
            <span className="leading-none">
              <span className="block text-2xl font-bold lowercase tracking-tight">redbtn</span>
              <span className="mt-1 block text-xs font-medium uppercase tracking-[0.18em] text-text-muted">
                privacy
              </span>
            </span>
          </Link>
        </header>

        <h1 className="mt-12 text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-text-muted">Effective {EFFECTIVE_DATE}</p>

        <nav aria-label="Contents" className="mt-8 rounded-2xl border border-border/60 bg-bg-elevated/80 p-5 text-sm">
          <ol className="grid gap-1.5 sm:grid-cols-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-text-muted hover:text-accent-text">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="mt-10 scroll-mt-8">
            <h2 className="text-xl font-semibold">{s.title}</h2>
            {s.body.map((b, i) =>
              typeof b === "string" ? (
                <p key={i} className="mt-3 leading-relaxed text-text-secondary">
                  {linkify(b)}
                </p>
              ) : (
                <ul key={i} className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-text-secondary">
                  {b.list.map((item, j) => (
                    <li key={j}>{linkify(item)}</li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
