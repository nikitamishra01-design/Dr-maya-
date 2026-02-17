import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#F4EFEA] text-[#1F3A5F] min-h-screen font-sans">

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Anxiety & Trauma Therapy in Santa Monica, California
        </h1>
        <p className="mt-6 text-lg max-w-3xl mx-auto">
          Compassionate, evidence-based therapy with Dr. Maya Reynolds, PsyD,
          helping adults navigate anxiety, trauma, burnout, and emotional overwhelm.
        </p>
        <button className="mt-8 bg-[#1F3A5F] text-white px-8 py-3 rounded-lg hover:bg-[#162B45] transition">
          Schedule a Consultation
        </button>
      </section>

      {/* ABOUT SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <Image
            src="/maya.png"
            alt="Dr. Maya Reynolds"
            width={450}
            height={550}
            className="rounded-xl shadow-lg"
            unoptimized
          />
        </div>
        <div>
          <h2 className="text-3xl font-semibold mb-6">
            Meet Dr. Maya Reynolds, PsyD
          </h2>
          <p className="mb-4">
            I am a Licensed Clinical Psychologist based in Santa Monica, CA,
            specializing in anxiety, trauma, panic, and burnout. I work with
            thoughtful, high-achieving adults who may appear capable on the
            outside but feel overwhelmed internally.
          </p>
          <p className="mb-4">
            My approach integrates CBT, EMDR, mindfulness, and body-based
            techniques to address both the emotional and physiological impact
            of stress and trauma. Therapy with me is collaborative, grounded,
            and focused on long-term resilience.
          </p>
          <p>
            I offer both in-person therapy in Santa Monica and secure telehealth
            sessions across California.
          </p>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-12">
            Areas of Specialization
          </h2>

          <div className="grid md:grid-cols-3 gap-10 text-left">

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Anxiety & Panic Therapy
              </h3>
              <p>
                Support for adults experiencing chronic worry, overthinking,
                panic attacks, or high-functioning anxiety. Treatment focuses
                on regulation skills, cognitive restructuring, and building
                emotional resilience.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Trauma Recovery (EMDR & CBT)
              </h3>
              <p>
                Therapy for individuals impacted by single-incident or
                long-standing trauma. Sessions prioritize safety,
                stabilization, and gradual processing to reduce distress and
                restore balance.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">
                Burnout & Stress Therapy
              </h3>
              <p>
                Helping professionals and high-achievers manage burnout,
                emotional exhaustion, and chronic stress while building
                healthier boundaries and sustainable coping tools.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* OUR OFFICE SECTION (NEW SECTION) */}
      <section className="py-24 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-6">
          A Calm Space for Healing
        </h2>
        <p className="max-w-3xl mx-auto mb-12">
          My Santa Monica office is designed to feel quiet, private, and
          grounding. With natural light and comfortable furnishings, the space
          allows clients to settle in and feel safe. In-person and telehealth
          sessions are both available.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <Image
            src="/office1.jpeg"
            alt="Therapy Office"
            width={600}
            height={400}
            className="rounded-lg shadow-md object-cover w-full h-64"
            unoptimized
          />
          <Image
            src="/office2.jpeg"
            alt="Counseling Space"
            width={600}
            height={400}
            className="rounded-lg shadow-md object-cover w-full h-64"
            unoptimized
          />
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[#1F3A5F] text-white py-20 text-center">
        <h2 className="text-3xl font-semibold mb-4">
          Ready to Begin Therapy?
        </h2>
        <p className="mb-8">
          Reach out today to schedule your first session and begin your path
          toward clarity and emotional balance.
        </p>
        <button className="bg-[#C7A14A] px-8 py-3 rounded-lg hover:opacity-90 transition">
          Book Your Consultation
        </button>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center bg-[#F4EFEA]">
        <p>
          © 2026 Dr. Maya Reynolds, PsyD | Santa Monica, California
        </p>
      </footer>

    </main>
  );
}
