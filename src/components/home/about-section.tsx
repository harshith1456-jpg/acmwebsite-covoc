export function AboutSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 py-16 md:flex-row md:items-center md:gap-24 md:px-20 md:py-20">
      <div className="flex w-full max-w-[577px] flex-col gap-6">
        <p className="font-[family-name:var(--font-plus-jakarta)] text-[14px] font-medium uppercase leading-5 tracking-[1.4px] text-[var(--acm-muted)]">
          why acm vnrvjiet ?
        </p>
        <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[40px] font-semibold leading-[1.05] text-white md:text-[64px] md:leading-[68px]">
          Empowering Students Through Technology and Innovation.
        </h2>
      </div>
      <div className="flex flex-1 flex-col gap-6">
        <p className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-normal leading-[29.25px] text-[var(--acm-muted)]">
          VNRVJIET ACM Student Chapter is a dynamic community of tech
          enthusiasts committed to fostering learning, innovation, and
          professional growth. Through workshops, hackathons, seminars, and
          collaborative initiatives, we create opportunities for students to
          explore emerging technologies and build practical skills.
        </p>
        <p className="font-[family-name:var(--font-inter)] text-[18px] font-normal leading-[29.25px] text-[var(--acm-muted)]">
          As part of the world&apos;s largest computing society, we help students
          bridge the gap between classroom learning and real-world technology
          while building the skills, network, and confidence needed for future
          careers.
        </p>
      </div>
    </section>
  );
}
