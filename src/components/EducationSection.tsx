'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { SpotlightCard } from './ui/SpotlightCard';
import { Badge } from './ui/Badge';
import {
  GraduationCap,
  Award,
  Users,
  CheckCircle2,
  BookOpen,
  Sparkles,
} from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education & Certification (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <Badge variant="cyan" size="md" icon={<GraduationCap className="w-3.5 h-3.5" />}>
                Academic Background
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-3">
                Education & Certifications
              </h2>
            </div>

            {/* Degree Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <SpotlightCard className="p-6 bg-surface/80 border-surface-border">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-cyan-400 border border-blue-500/20 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-white">
                        {PERSONAL_INFO.education.degree}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        {PERSONAL_INFO.education.status}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-cyan-300 mt-1">
                      {PERSONAL_INFO.education.institution}
                    </p>

                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      Comprehensive study of Computer Applications, Software Engineering principles, Object-Oriented Programming (OOP), Data Structures & Algorithms, Relational & NoSQL Databases, and Web Technologies.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Certification Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <SpotlightCard className="p-6 bg-surface/80 border-surface-border">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-white">
                        {PERSONAL_INFO.certification}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-blue-500/10 text-cyan-300 border border-blue-500/30">
                        Verified
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      Certified proficiency in full-stack architecture, responsive client-side development, RESTful microservices, state management, and modern web deployment pipelines.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>

          {/* Professional Strengths & Soft Skills (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Badge variant="violet" size="md" icon={<Users className="w-3.5 h-3.5" />}>
                Workplace Strengths
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-3">
                Teamwork & Execution
              </h2>
            </div>

            <SpotlightCard className="p-6 mt-6 bg-surface/80 border-surface-border h-full flex flex-col justify-center">
              <div className="space-y-4">
                {PERSONAL_INFO.softSkills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-surface-light/60 border border-white/5">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-200">{skill}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-surface-border text-xs text-slate-400">
                <p>
                  Experienced in cross-functional agile sprints, code reviews, PR workflows, and direct stakeholder communication.
                </p>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
