import FadeIn from "../../components/FadeIn";

function Card({ img, title, link }: any) {
    return (
        <div className="bg-gray-900/70 border border-gray-800 rounded-xl overflow-hidden shadow-xl hover:scale-105 transition">
            <img src={img} className="w-full h-44 object-cover" />

            <div className="p-4 text-center">
                <h3 className="text-blue-400 font-semibold mb-2">{title}</h3>

                <a
                    href={link}
                    target="_blank"
                    className="inline-block bg-blue-600 px-4 py-2 rounded text-sm hover:bg-blue-500 transition"
                >
                    View Project
                </a>
            </div>
        </div>
    );
}

export default function AllProjects() {
    return (
        <FadeIn>
            <section className="py-20">
                <h1 className="text-4xl font-bold mb-12 text-blue-400 text-center">
                    All Projects
                </h1>

                <div className="section-box grid md:grid-cols-3 gap-8">
                    <Card img="/sellergrowthvalley.png" title="Seller Growth " link="https://sellergrowthvalley.com/" />
                    <Card img="/alphotix.png" title="Digital Agency" link="https://alphotix.com/" />
                    <Card img="/nextvisioncontracting.png" title="Digital Agency" link="https://nextvisioncontracting.com/" />
                    <Card img="/clinicwebdesign.png" title="Clinic Web Design (Figma)" link="https://www.figma.com/design/pfJLhjIq6HvWVpl2z7ylum/Untitled?node-id=0-1&p=f" />
                    <Card img="/aiheropage.png" title="AI Hero Page Design (Figma)" link="https://www.figma.com/design/FK8c11ft3veaHIvPIKlzzF/Untitled?node-id=1-2" />
                    <Card img="/posales.png" title="POSales System" link="https://github.com/Haseeb178/POSales" />
                    <Card img="/techshop.png" title="Tech-Shop" link="https://github.com/Haseeb178/techshop-project" />
                    <Card img="/netflixclone.png" title="Netflix-Clone" link="https://github.com/Haseeb178/netflix-clone" />
                    <Card img="/brandpromoting.png" title="Brand Promoting" link="https://github.com/Haseeb178/Brand-Promoting-Web" />
                    
                </div>
            </section>
        </FadeIn>
    );
}
