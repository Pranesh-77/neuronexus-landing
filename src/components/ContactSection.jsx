import React from "react";
import { Phone, Mail, GraduationCap, Users } from "lucide-react";
import { eventData } from "../data/eventData";
import { SectionHeader, DaliMaskMotif } from "./HeistMotifs";
import { ProfessorGlassesSVG } from "./HeistCharacters";
import Tilt3DCard from "./Tilt3DCard";

function CoordinatorCard({ person, variant }) {
  const telHref = `tel:${person.phone.replace(/\s+/g, "")}`;
  const mailHref = `mailto:${person.email}`;

  return (
    <Tilt3DCard maxTilt={5} className="rounded-lg">
      <div className="rounded-lg bg-[#070709] border border-white/10 hover:border-[#E50914]/55 p-4 sm:p-5 transition-colors relative overflow-hidden group">
        {/* Crew Dossier Micro-Badge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 opacity-20 group-hover:opacity-60 transition-opacity"
        >
          {variant === "faculty" ? (
            <ProfessorGlassesSVG className="w-10 h-4 text-[#D4D4D8]" />
          ) : (
            <DaliMaskMotif className="w-6 h-7 text-[#FF1E27] group-hover:scale-110 transition-transform" />
          )}
        </div>

        <h4 className="font-display text-xl uppercase tracking-wide text-[#F8FAFC] pr-10">
          {person.name}
        </h4>
        <p className="text-xs sm:text-sm text-[#FF1E27] font-mono mt-0.5">
          {person.role}
        </p>
        {person.department && (
          <p className="text-xs text-[#A1A1AA] mt-1">{person.department}</p>
        )}

        <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:flex-wrap gap-3 font-mono text-xs">
          <a
            href={telHref}
            className="inline-flex items-center gap-2 text-[#D4D4D8] hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#E50914]" />
            <span>{person.phone}</span>
          </a>
          <a
            href={mailHref}
            className="inline-flex items-center gap-2 text-[#D4D4D8] hover:text-white transition-colors break-all"
          >
            <Mail className="w-3.5 h-3.5 text-[#E50914]" />
            <span>{person.email}</span>
          </a>
        </div>
      </div>
    </Tilt3DCard>
  );
}

export default function ContactSection() {
  const { contacts } = eventData;

  return (
    <section id="contact" className="relative border-b border-white/5 bg-[#070709]/65 perspective-scene">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeader
          eyebrow={contacts.eyebrow}
          heading={contacts.heading}
          subheading={contacts.subheading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1: Faculty Coordinators */}
          <div className="js-reveal-card heist-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#E50914]/15 border border-[#E50914]/40 text-[#FF1E27]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF1E27]">
                    MASTERMIND COMMAND
                  </div>
                  <h3 className="font-display text-2xl uppercase tracking-wide text-[#F8FAFC]">
                    Faculty Coordinators
                  </h3>
                </div>
              </div>
              <ProfessorGlassesSVG className="w-12 h-5 text-[#D4D4D8]/40 hidden sm:block" />
            </div>

            <div className="space-y-4">
              {contacts.facultyCoordinators.map((faculty) => (
                <CoordinatorCard key={faculty.email} person={faculty} variant="faculty" />
              ))}
            </div>
          </div>

          {/* Column 2: Student Coordinators */}
          <div className="js-reveal-card heist-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#E50914]/15 border border-[#E50914]/40 text-[#FF1E27]">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF1E27]">
                    KNOW-I CREW DOSSIERS
                  </div>
                  <h3 className="font-display text-2xl uppercase tracking-wide text-[#F8FAFC]">
                    Student Coordinators
                  </h3>
                </div>
              </div>
              <DaliMaskMotif className="w-7 h-8 text-[#FF1E27]/45 hidden sm:block" />
            </div>

            <div className="space-y-4">
              {contacts.studentCoordinators.map((student) => (
                <CoordinatorCard key={student.email} person={student} variant="student" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
