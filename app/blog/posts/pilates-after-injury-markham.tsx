import { CtaButton } from "@/app/components/cta-button";
import { site } from "@/app/lib/site";
import {
  A,
  Callout,
  Faq,
  type FaqItem,
  Figure,
  FigureRows,
  List,
  P,
  Section,
  Table,
} from "../prose";
import type { BlogPhoto, BlogPost } from "./types";

const dir = "/assets/blog/pilates-after-injury-markham";

// Intrinsic dimensions of the derivatives built by scripts/build-blog-photos.mjs.
const photo = {
  // Shared site photo (also the /education hero), used at its own size.
  hero: {
    src: "/assets/teaching/group-class-gary.webp",
    alt: "Gary Fok giving a hands-on cue during a small group Reformer class at Motion Vitality Pilates in Markham",
    width: 1800, height: 1113,
  },
  instructors: {
    src: `${dir}/mvp-instructors-markham-studio.webp`,
    alt: "Three Motion Vitality Pilates instructors at the Markham studio",
    width: 1148, height: 1435,
  },
  cueBarrel: {
    src: `${dir}/hands-on-cue-ladder-barrel.webp`,
    alt: "Instructor giving a hands-on cue to a client stretching over the Ladder Barrel",
    width: 1067, height: 1600,
  },
  cueGyrotonic: {
    src: `${dir}/instructor-guiding-gyrotonic-session.webp`,
    alt: "Instructor guiding a client through a movement on the GYROTONIC® Pulley Tower",
    width: 1067, height: 1600,
  },
  cueChair: {
    src: `${dir}/hands-on-cue-wunda-chair.webp`,
    alt: "Instructor checking a client's back position on the Wunda Chair",
    width: 1067, height: 1600,
  },
  // The first three are shared site photos, used at their own size.
  reformerRoom: {
    src: "/assets/studio/reformer-floor.webp",
    alt: "Reformer room at Motion Vitality Pilates in Markham",
    width: 1200, height: 800,
  },
  gyrotonicTower: {
    src: "/assets/equipment/gyrotonic-2.webp",
    alt: "GYROTONIC® Pulley Tower at Motion Vitality Pilates",
    width: 1200, height: 1800,
  },
  konnector: {
    src: "/assets/equipment/konnector-1.webp",
    alt: "Konnector® rope system on a Pilates Reformer",
    width: 1800, height: 1200,
  },
  trapezeTable: {
    src: `${dir}/trapeze-table-cadillac-markham.webp`,
    alt: "Trapeze Table (Cadillac) at Motion Vitality Pilates in Markham",
    width: 1600, height: 1067,
  },
  ladderBarrel: {
    src: `${dir}/ladder-barrel-pilates-markham.webp`,
    alt: "Pilates Ladder Barrel",
    width: 1600, height: 1067,
  },
  wundaChair: {
    src: `${dir}/wunda-chair-pilates-markham.webp`,
    alt: "Pilates Wunda Chair with handles",
    width: 1600, height: 1067,
  },
  gyrokinesisStool: {
    src: `${dir}/gyrokinesis-stool-markham.webp`,
    alt: "GYROKINESIS® stool in the GYROTONIC® room at Motion Vitality Pilates",
    width: 1067, height: 1600,
  },
} satisfies Record<string, BlogPhoto>;

const team = {
  gary: "/about/team/gary-fok",
  dorothy: "/about/team/dorothy-leung",
  florence: "/about/team/florence",
};

// Plain strings: they are also emitted as FAQPage structured data.
const faqs: FaqItem[] = [
  {
    q: "Is Pilates safe after an injury?",
    a: "For most people, yes, once a doctor or physiotherapist has cleared them for exercise and the instructor is trained to adapt the work. Pilates is low-impact, and spring resistance can support the body as well as challenge it.",
  },
  {
    q: "What’s the difference between clinical Pilates and Pilates at a studio like MVP?",
    a: "Clinical Pilates is usually delivered by a physiotherapist inside a clinic as part of treatment. At MVP, our instructors build on that work: we take you from the end of treatment to long-term strength, mobility and confidence, and we’re happy to work alongside your physio.",
  },
  {
    q: "Do I need Pilates experience before I start?",
    a: "No. Most of our clients with injuries start with a private session, with no experience needed.",
  },
  {
    q: "Which is better for an injury, Reformer or mat Pilates?",
    a: "It depends on the injury and the person. The Reformer and other studio equipment can make movement more supported and easier to adjust than mat work, which is why we have a full studio.",
  },
  {
    q: "Do your instructors speak Cantonese or Mandarin?",
    a: "Yes. Florence teaches in English, Cantonese and Mandarin.",
  },
  {
    q: "Where is Motion Vitality Pilates?",
    a: `${site.address.street}, ${site.address.locality}, Ontario. We’re a short drive from Unionville, Richmond Hill and Thornhill.`,
  },
];

// Source: the owner-approved draft of Dec 15, 2026, rewritten on Dec 16 in
// MVP's voice ("we") at the owner's request; Gary appears in the third
// person. His background comes from his own team bio. The physio talks are
// mentioned as MVP events only: by owner decision, marketing posts name and
// link no outside clinics.
function Body() {
  return (
    <>
      <P lead>
        Our founder, <A href={team.gary}>Gary Fok</A>, came to Pilates the way
        many of our clients do: after getting hurt. Years of martial arts
        training left him with more than one injury, and Pilates was what
        helped him rebuild strength and trust in his body. That experience is
        the reason Motion Vitality Pilates exists.
      </P>
      <P>
        MVP recently turned one. We celebrated with our Anniversary Rehab Week,
        two weeks of free talks with local physiotherapists followed by
        movement workshops. After a year of teaching in Markham, we’ve noticed
        people recovering from an injury tend to ask the same thing:{" "}
        <em>“How do I know if a Pilates studio is right for me?”</em>
      </P>
      <P>
        There are many good studios across Markham, Richmond Hill, North York
        and Scarborough. But a studio that is great for a fitness workout isn’t
        automatically right for a sore back, a new hip or a shoulder that is
        still healing. Here are the seven questions we’d ask if we were in your
        shoes.
      </P>
      <Callout>
        <strong>First, a note on safety.</strong> Pilates is not a replacement
        for medical care. If your pain is new, severe, getting worse, or comes
        with numbness, weakness or swelling, see your doctor or
        physiotherapist first. Pilates is often the next step: the bridge from
        treatment back to everyday life.
      </Callout>

      <Section id="instructor-training" title="1. Is the instructor trained to work with injuries?">
        <P>
          All Pilates certifications teach exercises. Not all of them teach you
          how to adapt those exercises for someone in pain. Ask which
          certification your instructor holds, how many hours it involved, and
          whether it covers rehabilitation.
        </P>
        <P>
          Ask how much experience your instructor has with injuries, and how
          they learned to adapt exercises for someone in pain. Gary founded
          MVP after more than 25 years in fitness and martial arts, so he
          teaches from both sides of recovery: as a coach, and as someone who
          has had to rebuild his own body. Each instructor on our team brings their own
          depth. <A href={team.dorothy}>Dorothy</A> pairs a comprehensive
          Pilates certification with a lifetime of dance and movement
          training. <A href={team.florence}>Florence</A> combines more than 30
          years of teaching with GYROTONIC® training and certificates in Active
          Neuromuscular Rehabilitation Medicine. Our Pilates instructors hold
          comprehensive Polestar Pilates certifications, meaning they’re
          trained across the whole studio, not on just one machine, with a
          strong focus on rehabilitation. As a Polestar Educator, Gary also{" "}
          <A href="/education/polestar-comprehensive-training">
            trains and mentors new Pilates teachers
          </A>{" "}
          here at MVP.
        </P>
        <P>
          <strong>What to listen for:</strong> an instructor who asks about
          your injury before teaching you anything.
        </P>
        <Figure
          photo={photo.instructors}
          narrow
          caption="Gary, founder of MVP, with our instructors at the Markham studio."
        />
      </Section>

      <Section id="movement-assessment" title="2. Will they look at how you move before planning your sessions?">
        <P>
          Two people with “lower back pain” can need completely different
          programs. A good studio will ask about your history, what your
          physiotherapist or doctor has told you, and what you want to get back
          to, whether that’s gardening, golf or carrying grandchildren. Then
          they’ll watch how you move.
        </P>
        <P>
          That’s why we usually suggest that people recovering from an injury{" "}
          <strong>start with a private session</strong> before joining group
          classes. At MVP, every exercise in a{" "}
          <A href="/pricing#pricing-private">private session</A> is adapted to
          your body, goals and pace, using the mat, the Reformer or other
          studio equipment as needed.
        </P>
        <FigureRows
          rows={[[photo.cueBarrel, photo.cueGyrotonic, photo.cueChair]]}
          mobile="swipe"
          caption="Hands-on guidance in private sessions, on the Ladder Barrel, the GYROTONIC® Pulley Tower and the Wunda Chair."
        />
      </Section>

      <Section id="class-size" title="3. How big are the classes?">
        <P>
          In a class of 15 or 20, an instructor can’t see everyone’s form. When
          you’re working around an injury, small details matter: how your
          pelvis moves, whether you’re holding your breath, whether one side is
          doing all the work.
        </P>
        <P>
          We cap our Reformer classes at <strong>8 people</strong>, so every
          person gets hands-on cues and personal attention.
        </P>
      </Section>

      <Section id="studio-equipment" title="4. Do they have more than a Reformer?">
        <P>
          The Reformer is a wonderful machine, and it’s what most studios
          offer. But after an injury, different equipment can support you in
          different ways:
        </P>
        <List>
          <li>
            <strong>Trapeze Table (Cadillac):</strong> a stable platform with
            springs and bars that can <em>assist</em> movement, so you can
            safely explore ranges that are hard to reach on the floor.
          </li>
          <li>
            <strong>Wunda Chair:</strong> upright, standing work for balance
            and controlled weight transfer.
          </li>
          <li>
            <strong>Ladder Barrel:</strong> supports the spine as it bends
            forward, back and to the side, for mobility work that is both
            supported and active.
          </li>
          <li>
            <strong>Konnector®:</strong> ropes link your hands and feet so the
            whole body moves as one unit. It’s very good at revealing
            imbalances between sides.
          </li>
          <li>
            <strong>GYROTONIC® Pulley Tower:</strong> smooth, circular,
            three-dimensional movement that is easy on the joints.
          </li>
        </List>
        <P>
          MVP’s Markham studio has all of these across{" "}
          <A href="/about/studio">three connected rooms</A>. Having more tools
          means your instructor can choose the right one for where you are in
          your recovery, rather than fitting you into a single machine.
        </P>
        <FigureRows
          rows={[
            [photo.reformerRoom, photo.gyrotonicTower],
            [photo.trapezeTable, photo.ladderBarrel, photo.wundaChair],
            [photo.gyrokinesisStool, photo.konnector],
          ]}
          mobileRows={[
            [photo.reformerRoom, photo.gyrotonicTower],
            [photo.trapezeTable, photo.ladderBarrel],
            [photo.gyrokinesisStool, photo.wundaChair],
            [photo.konnector],
          ]}
          caption="Around the studio: the Reformer room and GYROTONIC® Pulley Tower; the Trapeze Table, Ladder Barrel and Wunda Chair; a GYROKINESIS® stool and the Konnector®."
        />
      </Section>

      <Section id="physiotherapists" title="5. Do they work alongside physiotherapists?">
        <P>
          The best recovery happens when your health team and your movement
          teacher are on the same page. Ask whether the studio is comfortable
          following guidance from your physiotherapist.
        </P>
        <P>
          During our Anniversary Rehab Week, local physiotherapists gave free
          talks at MVP on{" "}
          <strong>
            low back pain, osteoporosis, pelvic floor health, persistent pain
            and hip and knee arthritis, and scoliosis and posture
          </strong>
          . After each talk, Gary led a movement workshop showing how those ideas
          translate into exercise. We see Pilates as working alongside
          physiotherapy, not competing with it. Bring your physio’s notes to
          your first session.
        </P>
      </Section>

      <Section id="age-and-condition" title="6. Can they adapt to your age and condition?">
        <P>
          Recovery looks different at 30 than at 70, and different again with
          scoliosis, osteoporosis or a joint replacement. Ask whether the
          studio has experience with people like you.
        </P>
        <P>
          Our team works with clients managing scoliosis (including
          Schroth-based exercises), arthritis, osteoporosis, hip replacements,
          Parkinson’s disease and more, as well as healthy aging. We offer{" "}
          <A href="/pricing#pricing-seniors">reduced-rate session packs for seniors</A>
          , and recently brought a gentle, adapted workshop to the Mon Sheong
          Foundation’s 55+ community (
          <A href="/blog/mon-sheong-55-pilates-workshop">
            Helping Seniors Move with More Confidence
          </A>
          ).
        </P>
      </Section>

      <Section id="recovery-to-strength" title="7. Is there a clear path from recovery to strength?">
        <P>
          Rehab isn’t the finish line. A good studio has a plan to take you
          from careful, supported sessions to confident, independent movement,
          and it doesn’t keep you in private sessions forever or rush you into
          a fast group class too early.
        </P>
        <P>
          A typical path at MVP: start with a <strong>private session</strong>{" "}
          to build your program, move to <strong>semi-private</strong> sessions
          with a partner, then join{" "}
          <A href="/schedule">small group Reformer classes</A> when you’re
          ready. Many clients also add <strong>GYROTONIC®</strong> for
          joint-friendly mobility.
        </P>
      </Section>

      <Section id="checklist" title="Your quick checklist">
        <Table
          caption="Seven questions to ask a Pilates studio after an injury, and what a good answer looks like"
          head={["Ask the studio", "A good sign"]}
          rows={[
            ["What certification do your instructors hold?", "Real experience with injuries, plus comprehensive training"],
            ["Will you assess me first?", "They ask about your history and watch how you move"],
            ["How many people per class?", "Small classes (MVP: max 8)"],
            ["What equipment do you use?", "More than one apparatus"],
            ["Do you work with physios?", "Yes, and they welcome your physio’s guidance"],
            ["Have you worked with my condition?", "Specific experience, not just “Pilates is good for everyone”"],
            ["What does progression look like?", "A clear path from private to group"],
          ]}
        />
      </Section>

      <Section id="faq" title="Frequently asked questions">
        <Faq items={faqs} />
      </Section>

      <aside aria-labelledby="ready-to-start" className="mx-auto mt-12 max-w-[52rem] border-t border-brand-200 pt-8">
        <h2 id="ready-to-start" className="text-3xl leading-none sm:text-4xl">
          Ready to start?
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-brand-950">
          If you’re recovering from an injury, book a{" "}
          <strong>private Pilates session</strong> ($100 for new clients) and
          we’ll build a plan around your body. Or start with our{" "}
          <strong>MVP Welcome Package</strong>: 3 group classes for $89.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <CtaButton href="/pricing#pricing-private" square arrow>Book a private session</CtaButton>
          <CtaButton href="/pricing#pricing-new-here" variant="outline" square arrow>Get the Welcome Package</CtaButton>
        </div>
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-base">
          <A href="/schedule">Book a Class</A>
          <A href="/pricing">View Pricing</A>
          <A href="/about/team">Meet the Team</A>
          <A href={`tel:${site.phone}`}>Call {site.phoneDisplay}</A>
        </p>
      </aside>

      <p className="mx-auto mt-10 max-w-[52rem] text-sm italic leading-relaxed text-muted-foreground">
        This article is for general information and isn’t medical advice.
        Please speak with your healthcare provider about your specific
        condition.
      </p>
    </>
  );
}

export const pilatesAfterInjury: BlogPost = {
  slug: "pilates-after-injury-markham",
  title: "Pilates After an Injury: 7 Questions to Ask Before You Choose a Studio in Markham",
  seoTitle: "Pilates After an Injury: 7 Questions to Ask | MVP Markham",
  description:
    "Recovering from an injury? Use these 7 questions to choose a safe Pilates studio in Markham, from instructor training to class size and equipment.",
  category: "Rehab",
  publishedAt: "2026-12-15",
  // Written as the studio ("we"); Gary appears in the third person.
  author: { type: "Organization", name: site.name },
  readingMinutes: 6,
  // No photo at the top of the post; this one is only for cards and link previews.
  hero: photo.hero,
  socialImage: `${dir}/social.jpg`,
  faqs,
  Body,
};
