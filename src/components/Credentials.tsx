import { CERTIFICATIONS, EDUCATION, SKILLS } from '../data/profile';

export default function Credentials() {
  return (
    <section id="education" className="py-16 md:py-24 border-t border-slate-200/80 bg-white">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column: Education & Certifications */}
          <div className="lg:col-span-7 space-y-14">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950 mb-8">
                Education
              </h2>

              <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {EDUCATION.map((item) => (
                  <div
                    key={item.degree}
                    className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6"
                  >
                    <div>
                      <h3 className="text-base font-semibold text-slate-950 leading-snug">
                        {item.degree}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        {item.institution}
                        <span aria-hidden="true" className="mx-2 text-slate-300">
                          ·
                        </span>
                        {item.meta}
                      </p>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <p className="font-mono text-sm font-medium text-slate-900 tabular-nums">
                        {item.score}
                      </p>
                      <p className="font-mono text-xs text-slate-500 tabular-nums mt-0.5">
                        {item.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 mb-6">
                Training &amp; Certification
              </h2>

              <ul className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={`${cert.title}-${cert.year}`}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
                  >
                    <div>
                      <p className="text-sm sm:text-[15px] font-medium text-slate-900">
                        {cert.title}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                      {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Skills */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950 mb-8">
              Skills
            </h2>

            <div className="space-y-8 border-t border-slate-200/80 pt-5">
              {SKILLS.map((group) => (
                <div key={group.category}>
                  <h3 className="text-sm font-semibold text-slate-950 mb-2.5">{group.category}</h3>
                  <ul className="space-y-1.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
