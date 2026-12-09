// app/privacy-policy/page.tsx
// Server component. Dark mode uses Tailwind `dark:` variants (see ContactSection note).
import type { Metadata } from "next";
import Link from "next/link";
import { Inter_Tight } from "next/font/google";

const sans = Inter_Tight({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Privacy Policy | CodeVira Labs",
  description:
    "How CodeVira Labs collects, uses and protects your information, including analytics, Meta Pixel and sales enquiries.",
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
    id: "who-we-are",
    title: "Who we are",
    body: [
      {
        t: "p",
        text: `${COMPANY} (“CodeVira Labs”, “we”, “us”) provides cloud, managed IT, web and app development and digital marketing services from Jaipur, Rajasthan, India. This policy explains what personal information we collect through our website, why we collect it and the choices you have. We act as the data controller for the information described here.`,
      },
    ],
  },
  {
    id: "what-we-collect",
    title: "Information we collect",
    body: [
      { t: "p", text: "We collect information in three ways." },
      {
        t: "ul",
        items: [
          "Information you give us: when you fill in our contact form, book a demo or email us, we receive your name, phone number, email address, the subject and the message you write, and anything else you choose to share.",
          "Information collected automatically: when you visit our website, our analytics and advertising tools collect your IP address, device and browser type, pages viewed, time on page, referring site, approximate location and how you interact with the site.",
          "Information from our advertising partners: if you reach our site from a Meta ad (Facebook or Instagram), Meta may share limited information about that visit with us, such as which ad brought you here.",
        ],
      },
      {
        t: "p",
        text: "We do not knowingly collect sensitive personal information such as payment card numbers, health data or government ID numbers through our website forms. Please do not include them in your message.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: [
      {
        t: "ul",
        items: [
          "To reply to your enquiry and provide the quote, demo or service you asked for.",
          "To follow up with you about our services as a potential customer (see “Sales enquiries and leads” below).",
          "To understand how visitors use our website so we can fix problems and improve it.",
          "To measure and improve our advertising, and to show our ads to people who may be interested.",
          "To keep our website secure and prevent spam and abuse.",
          "To meet our legal obligations.",
        ],
      },
    ],
  },
  {
    id: "analytics",
    title: "Analytics",
    body: [
      {
        t: "p",
        text: "We use Google Analytics to understand how people find and use our website. It uses cookies and similar technologies to collect information such as pages visited, session length, device type and approximate location. We use this data in aggregate to improve our content and performance, and we do not use it to identify you personally.",
      },
      {
        t: "p",
        text: "Google processes this data under its own privacy policy. You can opt out of Google Analytics across all websites by installing the Google Analytics Opt-out Browser Add-on.",
      },
    ],
  },
  {
    id: "meta-pixel",
    title: "Meta Pixel and advertising",
    body: [
      {
        t: "p",
        text: "Our website uses the Meta Pixel, a tracking tool from Meta Platforms. The Pixel records actions you take on our site, such as viewing a page or submitting our contact form, and shares them with Meta together with identifiers such as your IP address and browser cookie.",
      },
      { t: "p", text: "We use this to:" },
      {
        t: "ul",
        items: [
          "measure how well our Facebook and Instagram ads work;",
          "show our ads to people who have visited our site (retargeting); and",
          "find new people with similar interests to our visitors.",
        ],
      },
      {
        t: "p",
        text: "Meta may use this data for its own purposes, as described in the Meta Privacy Policy. You can control the ads you see in your Facebook or Instagram Ad Preferences, and you can turn off off-Meta activity in your Meta account settings.",
      },
      {
        t: "note",
        text: "We do not send the content of your contact form message to Meta. The Pixel only records that a form was submitted.",
      },
    ],
  },
  {
    id: "leads",
    title: "Sales enquiries and leads",
    body: [
      {
        t: "p",
        text: "When you contact us through the website, we treat your enquiry as a sales lead. We store your details in our customer relationship management (CRM) and email systems so our sales team can respond, send you a proposal and follow up.",
      },
      {
        t: "ul",
        items: [
          "We use your details to contact you about your enquiry and related services.",
          "We may email or call you a small number of follow-ups. You can ask us to stop at any time by replying “unsubscribe” or writing to us at the address below.",
          "We do not sell your personal information to anyone.",
          "If you do not become a customer, we delete or anonymise your lead data after the retention period below.",
        ],
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies and your choices",
    body: [
      {
        t: "p",
        text: "Analytics and advertising tools use cookies and similar technologies. You can manage them in the following ways:",
      },
      {
        t: "ul",
        items: [
          "Browser settings: block or delete cookies in your browser. Parts of the site may not work as expected if you do.",
          "Consent banner: where shown, choose which categories of cookies to allow. You can change your choice at any time.",
          "Do Not Track and ad blockers: these may reduce the data collected, though we cannot guarantee that every tool respects them.",
        ],
      },
    ],
  },
  {
    id: "sharing",
    title: "Who we share information with",
    body: [
      { t: "p", text: "We share personal information only where needed, with:" },
      {
        t: "ul",
        items: [
          "Service providers who help us run the website, send email, host data and manage our CRM, under agreements that limit how they can use it.",
          "Google and Meta, through the analytics and advertising tools described above.",
          "Professional advisers, regulators or authorities where the law requires it.",
          "A buyer or successor if our business is sold or restructured, with notice to you where required.",
        ],
      },
      {
        t: "p",
        text: "Some of these providers are based outside India, so your information may be processed in other countries. We take steps to make sure it stays protected.",
      },
    ],
  },
  {
    id: "legal-basis",
    title: "Our legal basis",
    body: [
      {
        t: "p",
        text: "In India we process personal information on the basis of your consent and for legitimate uses permitted under the Digital Personal Data Protection Act, 2023. For visitors in the European Economic Area or the United Kingdom, we rely on your consent for analytics and advertising cookies, and on our legitimate interest in answering your enquiry and growing our business for sales follow-up.",
      },
    ],
  },
  {
    id: "retention",
    title: "How long we keep information",
    body: [
      {
        t: "ul",
        items: [
          "Contact form and lead data: up to 24 months from your last interaction with us, or longer while you are a customer.",
          "Analytics data: up to 14 months, or the period set in our Google Analytics settings.",
          "Advertising data held by Meta: according to Meta’s own retention rules.",
          "Records we must keep by law, such as invoices: for the period the law requires.",
        ],
      },
    ],
  },
  {
    id: "security",
    title: "How we protect your information",
    body: [
      {
        t: "p",
        text: "We use encryption in transit, access controls, and secure hosting to protect the information we hold. No system is completely secure, so if you believe your information has been put at risk, please contact us straight away.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: [
      { t: "p", text: "You can ask us to:" },
      {
        t: "ul",
        items: [
          "tell you what personal information we hold about you and give you a copy;",
          "correct information that is wrong or incomplete;",
          "delete your information, or restrict how we use it;",
          "stop sending you marketing; and",
          "withdraw your consent at any time, which will not affect what we did before.",
        ],
      },
      {
        t: "p",
        text: `To use any of these rights, email us at ${EMAIL}. We may need to confirm your identity first and will reply within a reasonable time. If you are unhappy with our response, you can complain to the data protection authority in your country.`,
      },
    ],
  },
  {
    id: "children",
    title: "Children",
    body: [
      {
        t: "p",
        text: "Our services are for businesses and are not directed at children under 18. We do not knowingly collect information from children. If you think a child has sent us information, contact us and we will delete it.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      {
        t: "p",
        text: "We may update this policy when our services or the law change. We will post the new version on this page with a new “last updated” date, and tell you directly if the changes are significant.",
      },
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    body: [
      {
        t: "p",
        text: `Questions about this policy or your information? Write to us at ${EMAIL}, or at CodeVira Labs, 66/188, Heera path, Sanganer, Mansarovar, Jaipur – 302020, Rajasthan, India. You can also use our contact page.`,
      },
    ],
  },
];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black dark:focus-visible:outline-white";

export default function PrivacyPolicyPage() {
  return (
    <main
      className={`${sans.className} w-full bg-[#fafafa] text-[#0b0b0b] dark:bg-[#0b0b0b] dark:text-white`}
    >
      {/* Hero */}
      <section className="mx-auto flex max-w-[860px] flex-col items-center px-5 pb-12 pt-36 text-center md:pb-16 md:pt-44">
        <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.05em] sm:text-5xl md:text-[56px]">
          Privacy Policy
        </h1>
        <p className="mt-6 max-w-[600px] text-[16px] leading-relaxed tracking-[-0.02em] text-black/65 md:text-[18px] dark:text-white/65">
          What we collect, why we collect it and the choices you have, including
          how we use analytics, Meta Pixel and sales enquiries.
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
          Questions about your data?
        </h2>
        <p className="mx-auto mt-5 max-w-[480px] text-[16px] tracking-[-0.02em] text-white/60">
          Write to us and we will reply within one business day.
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