// app/terms-of-service/page.tsx
// Server component. Dark mode uses Tailwind `dark:` variants (see ContactSection note).
import type { Metadata } from "next";
import Link from "next/link";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Terms of Service | CodeVira Labs",
  description:
    "The terms that apply when you use the CodeVira Labs website and our cloud, managed IT, development and digital marketing services.",
};

const COMPANY = "CodeVira Labs Private Limited";
const EMAIL = "info@codevira.com";
const UPDATED = "9 December 2026";

type Block =
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "note"; text: string };

type Section = { id: string; title: string; body: Block[] };

const sections: Section[] = [
  {
    id: "agreement",
    title: "Agreement to these terms",
    body: [
      {
        t: "p",
        text: `These terms apply to your use of the CodeVira Labs website and to any enquiry you make through it. “CodeVira Labs”, “we” and “us” mean ${COMPANY}, based in Jaipur, Rajasthan, India. By using the website you agree to these terms. If you do not agree, please do not use it.`,
      },
      {
        t: "p",
        text: "If you are using the website on behalf of a company, you confirm that you have the authority to bind that company.",
      },
    ],
  },
  {
    id: "services",
    title: "Our services",
    body: [
      {
        t: "p",
        text: "We provide cloud consulting and migration, managed IT, DevOps, web and mobile app development, and digital marketing services. The website describes these services in general terms only. Nothing on the website is an offer that you can accept to create a contract.",
      },
      {
        t: "note",
        text: "Paid work is governed by a separate written agreement, proposal or statement of work. If it conflicts with these terms, that signed document takes priority.",
      },
    ],
  },
  {
    id: "website-use",
    title: "Using the website",
    body: [
      { t: "p", text: "You agree not to:" },
      {
        t: "ul",
        items: [
          "use the website for anything unlawful, or in a way that harms others;",
          "try to gain access to our systems, other users’ data or any part of the website you are not allowed to use;",
          "introduce malware, run automated scraping, or overload the website;",
          "send false, misleading or spam messages through our contact form; or",
          "copy, resell or reuse our content except as these terms allow.",
        ],
      },
      {
        t: "p",
        text: "We may suspend or block access to the website at any time, for example for maintenance, security reasons or a breach of these terms.",
      },
    ],
  },
  {
    id: "enquiries",
    title: "Enquiries and quotes",
    body: [
      {
        t: "p",
        text: "When you send us an enquiry, please give accurate information. We use it to reply and to prepare a proposal, as described in our Privacy Policy. Quotes and estimates we give are based on the information you provide and are valid for the period stated in them. Sending an enquiry does not oblige either of us to enter a contract.",
      },
    ],
  },
  {
    id: "fees",
    title: "Fees and payment",
    body: [
      {
        t: "p",
        text: "Fees, billing schedules and payment terms are set out in your agreement or statement of work. Unless it says otherwise:",
      },
      {
        t: "ul",
        items: [
          "invoices are payable within 15 days of the invoice date;",
          "fees are quoted before applicable taxes, such as GST, which are added to the invoice;",
          "late payments may attract interest and may lead us to pause work until the balance is paid; and",
          "third-party costs, such as cloud usage, software licences and advertising spend, are charged separately and passed on at cost.",
        ],
      },
    ],
  },
  {
    id: "client-duties",
    title: "Your responsibilities as a client",
    body: [
      {
        t: "ul",
        items: [
          "Provide the access, information, content and approvals we reasonably need, on time.",
          "Make sure you have the rights to any material, data, logos or accounts you give us.",
          "Keep your login details and cloud account credentials safe, and tell us quickly if you suspect they have been misused.",
          "Follow the rules of any third-party platform we use for you, such as Meta, Google, AWS or Microsoft.",
        ],
      },
      {
        t: "p",
        text: "Delays caused by missing access or late feedback may change delivery dates and costs.",
      },
    ],
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: [
      {
        t: "p",
        text: "The website, including its text, design, logos, graphics and code, belongs to CodeVira Labs or our licensors and is protected by intellectual property laws. You may view and share it for personal or internal business use, but you may not copy or reuse it commercially without our written permission.",
      },
      {
        t: "p",
        text: "For project work, who owns the deliverables is set out in your agreement. As a default, once you have paid in full, you own the custom work we create for you. We keep ownership of our pre-existing tools, templates and know-how, and give you a licence to use them as part of the deliverables. Open-source and third-party components stay under their own licences.",
      },
    ],
  },
  {
    id: "third-party",
    title: "Third-party services",
    body: [
      {
        t: "p",
        text: "Our work often relies on services we do not control, including Amazon Web Services, Microsoft Azure, Google Cloud, Google Analytics, Meta platforms and payment or hosting providers. These are provided under their own terms and prices, and we are not responsible for their outages, changes or decisions, such as an ad account being restricted. The website may also link to other sites, which we do not control or endorse.",
      },
    ],
  },
  {
    id: "confidentiality",
    title: "Confidentiality and data protection",
    body: [
      {
        t: "p",
        text: "We treat non-public business information you share with us as confidential and use it only to provide the services. We handle personal information in line with our Privacy Policy. Where we process personal data on your behalf as part of a project, we will agree the details in writing, including security measures and what happens to the data when the work ends.",
      },
    ],
  },
  {
    id: "disclaimer",
    title: "Disclaimers",
    body: [
      {
        t: "p",
        text: "We take care to keep the website accurate and available, but it is provided “as is” and “as available”. We do not promise that it will always be free of errors or interruptions, or that its content is complete or up to date. Any results mentioned in our case studies, such as uptime, cost savings or conversion gains, reflect specific projects and are not a guarantee of what you will achieve.",
      },
      {
        t: "p",
        text: "We cannot guarantee particular outcomes from marketing work, such as search rankings, ad performance or lead volumes, because these depend on factors outside our control.",
      },
    ],
  },
  {
    id: "liability",
    title: "Limit of liability",
    body: [
      {
        t: "p",
        text: "To the extent the law allows, CodeVira Labs is not liable for indirect or consequential losses, or for lost profits, revenue, data or business opportunities arising from your use of the website or our services. For project work, our total liability is limited to the fees you paid us for the services giving rise to the claim in the 12 months before it arose, unless your agreement states a different limit.",
      },
      {
        t: "p",
        text: "Nothing in these terms limits liability that cannot be limited by law, such as liability for fraud.",
      },
    ],
  },
  {
    id: "indemnity",
    title: "Indemnity",
    body: [
      {
        t: "p",
        text: "You agree to cover us against claims, losses and reasonable costs arising from material you give us that infringes someone else’s rights, or from your breach of these terms or of the law. We will tell you promptly about any such claim and cooperate in dealing with it.",
      },
    ],
  },
  {
    id: "termination",
    title: "Ending the relationship",
    body: [
      {
        t: "p",
        text: "You can stop using the website at any time. Either of us can end a services agreement as set out in that agreement, typically by written notice. If an agreement ends, you will pay for work completed and costs incurred up to that date, and we will return or delete your data and hand over deliverables on request. Sections that by their nature should continue, such as those on intellectual property, confidentiality, liability and governing law, continue after the agreement ends.",
      },
    ],
  },
  {
    id: "law",
    title: "Governing law and disputes",
    body: [
      {
        t: "p",
        text: "These terms are governed by the laws of India. We will try to resolve any dispute by talking to you first. If that does not work, the courts of Jaipur, Rajasthan have exclusive jurisdiction, unless your agreement provides for arbitration or another process.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: [
      {
        t: "p",
        text: "We may update these terms from time to time. The latest version will always be on this page with its “last updated” date. By continuing to use the website after a change, you accept the updated terms.",
      },
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    body: [
      {
        t: "p",
        text: `Questions about these terms? Email ${EMAIL}, or write to CodeVira Labs, 66/188, Heera path, Sanganer, Mansarovar, Jaipur – 302020, Rajasthan, India.`,
      },
    ],
  },
];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black dark:focus-visible:outline-white";

export default function TermsOfServicePage() {
  return (
    <main
      className={`${sans.className} w-full bg-[#fafafa] text-[#0b0b0b] dark:bg-[#0b0b0b] dark:text-white`}
    >
      {/* Hero */}
      <section className="mx-auto flex max-w-[860px] flex-col items-center px-5 pb-12 pt-36 text-center md:pb-16 md:pt-44">
        <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.05em] sm:text-5xl md:text-[56px]">
          Terms of Service
        </h1>
        <p className="mt-6 max-w-[600px] text-[16px] leading-relaxed tracking-[-0.02em] text-black/65 md:text-[18px] dark:text-white/65">
          The rules that apply when you use our website and work with us on
          cloud, development and marketing projects.
        </p>
        <p className="mt-5 rounded-full bg-white px-4 py-2 text-[13px] text-black/60 shadow-[6px_8px_18px_-10px_rgba(0,0,0,0.3)] ring-1 ring-black/5 dark:bg-[#141414] dark:text-white/60 dark:shadow-none dark:ring-white/10">
          Last updated: {UPDATED}
        </p>
      </section>

      <section className="mx-auto grid max-w-[1168px] gap-8 px-4 pb-24 md:px-8 lg:grid-cols-[260px_1fr] lg:gap-12">
        {/* Contents */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav
            aria-label="Contents"
            className="rounded-[28px] bg-white p-6 ring-1 ring-black/5 dark:bg-[#141414] dark:ring-white/10"
          >
            <h2 className="text-[15px] font-medium tracking-[-0.02em]">On this page</h2>
            <ol className="mt-4 space-y-2.5 text-[14px] tracking-[-0.01em] text-black/65 dark:text-white/65">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`flex gap-2 transition-colors hover:text-black dark:hover:text-white ${focus}`}
                  >
                    <span className="w-5 shrink-0 text-black/35 dark:text-white/35">{i + 1}.</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        {/* Policy */}
        <article className="rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.2)] ring-1 ring-black/5 md:rounded-[36px] md:p-12 dark:bg-[#141414] dark:shadow-none dark:ring-white/10">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className={`scroll-mt-28 ${i > 0 ? "mt-12 border-t border-black/10 pt-12 dark:border-white/10" : ""}`}
            >
              <h2 className="text-[24px] font-medium leading-tight tracking-[-0.04em] md:text-[30px]">
                {i + 1}. {s.title}
              </h2>
              <div className="mt-5 space-y-4">
                {s.body.map((b, idx) => {
                  if (b.t === "p")
                    return (
                      <p key={idx} className="max-w-[68ch] text-[16px] leading-[1.75] text-black/75 dark:text-white/75">
                        {b.text}
                      </p>
                    );
                  if (b.t === "ul")
                    return (
                      <ul
                        key={idx}
                        className="max-w-[68ch] list-disc space-y-2.5 pl-6 text-[16px] leading-[1.7] text-black/75 marker:text-black/30 dark:text-white/75 dark:marker:text-white/30"
                      >
                        {b.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    );
                  return (
                    <p
                      key={idx}
                      className="max-w-[68ch] rounded-2xl border-l-4 border-[#3b5bff] bg-[#f2f2f2] p-4 text-[15px] font-medium leading-relaxed dark:bg-[#1f1f1f]"
                    >
                      {b.text}
                    </p>
                  );
                })}
              </div>
            </section>
          ))}
        </article>
      </section>

      {/* CTA */}
      <section className="bg-black px-5 py-20 text-center text-white md:py-24 dark:border-t dark:border-white/10">
        <h2 className="mx-auto max-w-[620px] text-[30px] font-medium leading-[1.1] tracking-[-0.05em] md:text-[42px]">
          Questions about these terms?
        </h2>
        <p className="mx-auto mt-5 max-w-[480px] text-[16px] tracking-[-0.02em] text-white/60">
          Write to us and we will reply within one business day. You can also read
          our{" "}
          <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-white">
            Privacy Policy
          </Link>
          .
        </p>
        <Link
          href="/contact-us"
          className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 text-[15px] font-medium tracking-[-0.02em] text-black transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Contact us
        </Link>
      </section>
    </main>
  );
}