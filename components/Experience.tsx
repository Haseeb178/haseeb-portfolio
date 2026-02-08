import FadeIn from "./FadeIn";

function Item({ title, company, time }: any) {
  return (
    <div className="border-l-2 border-blue-500 pl-6 space-y-1">
      <h3 className="text-lg font-semibold text-blue-400">{title}</h3>
      <p className="text-gray-400">{company}</p>
      <p className="text-sm text-gray-500">{time}</p>
    </div>
  );
}

export default function Experience() {
  return (
    <FadeIn>
      <section id="experience" className="py-20 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-10 text-blue-400">
          Experience
        </h2>

        <div className="section-box space-y-8">
          <Item title="Junior SEO Specialist" company="SmartBaba" time="2025–Present" />
          <Item title="Software Engineering" company="Payactiv" time="2 Months" />
        </div>
      </section>
    </FadeIn>
  );
}
