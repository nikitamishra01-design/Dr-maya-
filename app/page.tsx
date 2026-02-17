// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#f5f4f2] text-gray-900 min-h-screen font-sans">

      {/* Profile Section */}
      <section className="flex flex-col md:flex-row items-center max-w-6xl mx-auto py-24 px-6 gap-12">
        
        {/* Left: Profile Image */}
        <div className="flex-shrink-0 text-center md:text-left">
          <Image
            src="/maya.png" // <-- public folder
            alt="Dr. Maya Reynolds"
            width={400}
            height={500}
            className="rounded-xl shadow-lg object-cover"
            unoptimized
          />
          <h1 className="text-3xl md:text-4xl font-bold mt-4 hover:text-blue-600 transition-colors duration-300">
            Dr. Maya Reynolds, PsyD
          </h1>
          <p className="text-gray-700 hover:text-blue-500 transition-colors duration-300">
            Licensed Clinical Psychologist – Santa Monica, CA
          </p>
        </div>

        {/* Right: Text Content */}
        <div className="md:flex-1 flex flex-col justify-center space-y-4">
          <p className="transition-colors duration-300 hover:text-blue-600">
            I’m a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults who feel overwhelmed by <strong>anxiety, stress, or lingering effects of past experiences</strong>. Many of my clients are high-achieving, thoughtful, and self-aware—but internally feel exhausted, stuck in overthinking, or emotionally on edge.
          </p>
          <p className="transition-colors duration-300 hover:text-blue-600">
            My work often focuses on <strong>anxiety, panic, trauma, and burnout</strong>. I take a warm, collaborative, and grounded approach to therapy, integrating evidence-based methods such as <strong>CBT, EMDR, mindfulness, and body-oriented techniques</strong> to help clients understand both the emotional and physiological sides of their experiences.
          </p>
          <p className="transition-colors duration-300 hover:text-blue-600">
            Trauma work is an important part of my practice. I support adults who have experienced both single-incident and long-standing trauma. My approach emphasizes <strong>safety, stabilization, and emotional regulation</strong>, helping clients feel more balanced in daily life.
          </p>
          <p className="transition-colors duration-300 hover:text-blue-600">
            I provide both <strong>in-person therapy in my Santa Monica office</strong> and secure telehealth sessions for clients across California. My office is a quiet, private space designed to feel calm and grounding, with natural light and comfortable, uncluttered furnishings.
          </p>
          <p className="transition-colors duration-300 hover:text-blue-600">
            Therapy works best when clients feel respected, understood, and actively involved in the process. My goal is not just symptom relief, but helping clients develop insight, resilience, and a stronger relationship with themselves over time.
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition mt-4 w-max">
            Book a Session
          </button>
        </div>
      </section>

      {/* Office Section */}
      <section className="py-24 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-4 hover:text-blue-600 transition-colors duration-300">
          Our Office
        </h2>
        <p className="mb-8 hover:text-gray-700 transition-colors duration-300">
          Located in the heart of Santa Monica, our office provides a quiet, calming environment with natural light and comfortable furnishings. Clients often feel at ease upon arrival. We offer both in-person and secure telehealth sessions.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <Image
              src="/office1.jpeg"
              alt="Office Image 1"
              width={600}
              height={400}
              className="object-cover w-full h-64"
              unoptimized
            />
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <Image
              src="/office2.jpeg"
              alt="Office Image 2"
              width={600}
              height={400}
              className="object-cover w-full h-64"
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center bg-[#dbeefb]">
        <p className="text-gray-800">&copy; 2026 Dr. Maya Reynolds, PsyD – Santa Monica, CA</p>
      </footer>
    </main>
  );
}
