import FadeIn from "./FadeIn";

function SkillBar({ name, level }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm text-gray-400">
        <span>{name}</span>
        <span>{level}</span>
      </div>

      <div className="w-full bg-gray-800 h-2 rounded">
        <div className="bg-blue-500 h-2 rounded" style={{ width: level }} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <FadeIn>
      <section id="skills" className="py-20 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-10 text-blue-400">Skills</h2>

        <div className="section-box space-y-6">
          <SkillBar name="C# / ASP.NET" level="90%" />
          <SkillBar name="JavaScript / Next.js" level="80%" />
          <SkillBar name="SQL / Databases" level="85%" />
          <SkillBar name="UI/UX Design (Figma)" level="75%" />
          <SkillBar name="SEO & Web Optimization" level="70%" />
        </div>
      </section>
    </FadeIn>
  );
}
