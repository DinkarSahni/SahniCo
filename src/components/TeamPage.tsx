import React from 'react';
import { motion } from 'motion/react';
import { Mail, Linkedin, Award, GraduationCap, Briefcase } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ScrollToTop from './ScrollToTop';

export default function TeamPage() {
  const team = [
    {
      name: 'CA Dinkar Sahni',
      role: 'Founder & Managing Partner',
      qualification: 'Chartered Accountant',
      specialization: ['Tax Planning', 'Audit & Assurance', 'Corporate Law'],
      experience: '15+ years',
      email: 'dinkarsahni@gmail.com',
      description: 'Expert in taxation, audit, and financial advisory with extensive experience in corporate compliance and strategic financial planning.',
      certifications: [
        'Chartered Accountant (ICAI)',
        'Certified Tax Practitioner',
        'Corporate Law Specialist'
      ] 
    }
  ];

  const values = [
    {
      title: 'INTEGRITY',
      description: 'Maintaining highest ethical standards in all professional engagements',
      icon: Award
    },
    {
      title: 'EXCELLENCE',
      description: 'Delivering superior quality services with precision and expertise',
      icon: GraduationCap
    },
    {
      title: 'INNOVATION',
      description: 'Leveraging technology and modern solutions for client success',
      icon: Briefcase
    }
  ];

  const expertise = [
    { area: 'Taxation Services', level: 95 },
    { area: 'Audit & Assurance', level: 92 },
    { area: 'Corporate Compliance', level: 90 },
    { area: 'Financial Advisory', level: 88 },
    { area: 'GST & Indirect Tax', level: 93 },
    { area: 'Digital Solutions', level: 85 }
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <ScrollToTop />
      
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
            OUR <span className="text-[#628ca2]">TEAM</span>
          </h1>
          <motion.div
            className="w-32 h-px bg-[#628ca2] mx-auto mb-8"
            initial={{ width: 0 }}
            animate={{ width: 128 }}
            transition={{ duration: 1, delay: 0.3 }}
          />
          <p className="text-xl text-white/60 font-light max-w-3xl mx-auto leading-relaxed">
            Professional expertise backed by years of experience and commitment to excellence
          </p>
        </motion.div>

        {/* Team Member */}
        {team.map((member, index) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-20"
          >
            <Card className="border-[#628ca2]/20 bg-black overflow-hidden">
              <div className="grid lg:grid-cols-5 gap-8">
                {/* Image Section */}
                <div className="lg:col-span-2 relative bg-gradient-to-br from-[#628ca2]/20 to-transparent p-12 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-48 h-48 bg-[#628ca2]/10 border-2 border-[#628ca2]/30 flex items-center justify-center">
                      <div className="text-6xl font-light text-[#628ca2]">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-48 h-48 border-2 border-[#628ca2]/10" />
                  </div>
                </div>

                {/* Details Section */}
                <div className="lg:col-span-3 p-8 lg:p-12">
                  <h2 className="text-3xl font-light tracking-wider mb-2">{member.name}</h2>
                  <p className="text-[#628ca2] font-light mb-4 tracking-wide">{member.role}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-4 py-2 bg-[#628ca2]/10 border border-[#628ca2]/30 text-[#628ca2] text-sm font-light">
                      {member.qualification}
                    </span>
                    <span className="px-4 py-2 bg-white/5 border border-white/10 text-white/70 text-sm font-light">
                      {member.experience} Experience
                    </span>
                  </div>

                  <p className="text-white/70 font-light leading-relaxed mb-8">
                    {member.description}
                  </p>

                  {/* Specialization */}
                  <div className="mb-8">
                    <h4 className="text-sm text-white/60 font-light mb-3 tracking-wider">SPECIALIZATION</h4>
                    <div className="flex flex-wrap gap-3">
                      {member.specialization.map(spec => (
                        <span key={spec} className="px-4 py-2 border border-white/20 text-sm font-light">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="mb-8">
                    <h4 className="text-sm text-white/60 font-light mb-3 tracking-wider">PROFESSIONAL CERTIFICATIONS</h4>
                    <ul className="space-y-2">
                      {member.certifications.map(cert => (
                        <li key={cert} className="flex items-center gap-3 text-sm font-light text-white/70">
                          <Award className="w-4 h-4 text-[#628ca2]" />
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact */}
                  <div className="flex gap-4">
                    <Button
                      onClick={() => window.location.href = `mailto:${member.email}`}
                      className="bg-[#628ca2] hover:bg-white hover:text-black"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Contact
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        {/* Expertise Areas */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-light tracking-wider mb-12 text-center">
            AREAS OF <span className="text-[#628ca2]">EXPERTISE</span>
          </h2>
          <Card className="p-8 lg:p-12 bg-black border-[#628ca2]/20">
            <div className="space-y-6">
              {expertise.map((item, index) => (
                <motion.div
                  key={item.area}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-light">{item.area}</span>
                    <span className="text-[#628ca2] font-light">{item.level}%</span>
                  </div>
                  <div className="h-2 bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#628ca2] to-[#628ca2]/60"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-light tracking-wider mb-12 text-center">
            OUR <span className="text-[#628ca2]">VALUES</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-8 bg-black border-[#628ca2]/20 text-center h-full">
                  <div className="w-16 h-16 border border-[#628ca2]/40 mx-auto mb-6 flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-[#628ca2]" />
                  </div>
                  <h3 className="text-xl font-light tracking-wider mb-4">{value.title}</h3>
                  <p className="text-white/60 font-light leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Professional Memberships */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <Card className="p-12 bg-black border-[#628ca2]/20 text-center">
            <h3 className="text-2xl font-light tracking-wider mb-6">
              PROFESSIONAL <span className="text-[#628ca2]">MEMBERSHIPS</span>
            </h3>
            <div className="flex flex-wrap justify-center gap-8 text-white/60 font-light">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#628ca2]" />
                Institute of Chartered Accountants of India (ICAI)
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
