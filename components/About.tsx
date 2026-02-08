import FadeIn from "./FadeIn";

export default function About() {
  return (
    <FadeIn>
      <section id="about" className="py-20 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-6 text-blue-400">About Me</h2>

        <p className="section-box">
          I am a passionate Software Engineer with strong experience in C#, ASP.NET, SQL, and modern web technologies. I enjoy building high-quality applications and continuously improving my skills through real-world projects and learning.
        </p>
      </section>
    </FadeIn>
  );
}
