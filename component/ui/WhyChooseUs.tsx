import { Inter_Tight } from "next/font/google";

const font = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export type WhyChooseUsProps = {
  title?: string;
  description?: string;
  items?: { title: string; description: string }[];
};

const webDevItems = [
  {
    title: "Your Website Looks Dated",
    description:
      "Visitors judge your business within seconds. We redesign and rebuild your site so it looks current, earns trust and still feels like your brand.",
  },
  {
    title: "Pages Load Too Slowly",
    description:
      "Slow pages lose visitors before they see your offer. We optimise images, code and hosting so your site feels quick on any connection.",
  },
  {
    title: "It Breaks On Mobile",
    description:
      "Tiny text, overlapping blocks and hard-to-tap buttons drive people away. We build responsive layouts that work on phones, tablets and desktops.",
  },
  {
    title: "Traffic Isn’t Turning Into Enquiries",
    description:
      "Visits mean little if nobody gets in touch. We clarify your pages, calls to action and forms so the next step is obvious.",
  },
  {
    title: "Simple Updates Need A Developer",
    description:
      "Changing a headline shouldn’t take a week. We set up an easy content system so your team can edit pages with confidence.",
  },
  {
    title: "Your Platform Can’t Keep Up",
    description:
      "Templates and patched-together plugins limit growth. We build scalable web applications that support new features and integrations.",
  },
];

export default function WhyChooseUs({
  title = "Why Businesses Choose Our Web Development Services",
  description = "A slow, dated or hard-to-manage website holds your business back. Here are six problems we help you solve.",
  items = webDevItems,
}: WhyChooseUsProps) {
  return (
    <section className={`${font.className} bg-white px-5 py-16 text-neutral-950 md:px-12 lg:py-24`}>
      <div className="mx-auto max-w-[620px] text-center">
        <h2 className="text-balance text-3xl font-medium leading-[1.1] tracking-[-0.04em] sm:text-[42px]">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-[500px] text-sm font-light leading-relaxed text-neutral-600 md:text-base">
          {description}
        </p>
      </div>

      <ol className="mx-auto mt-12 grid max-w-[1200px] gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.title} className="rounded-2xl bg-[#f8f8f8] p-5 lg:p-6">
            <span
              aria-hidden="true"
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-10 text-xl font-medium leading-tight tracking-[-0.025em] lg:mt-14">
              {item.title}
            </h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-neutral-600">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}