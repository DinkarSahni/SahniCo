import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, DollarSign, Send, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner@2.0.3';

const jobOpenings = [
  {
    id: 1,
    title: 'Senior Chartered Accountant',
    department: 'Audit & Assurance',
    location: 'Office Location',
    type: 'Full-time',
    experience: '5-8 years',
    description: 'Lead audit engagements, manage client relationships, and mentor junior team members.',
    requirements: [
      'CA qualified with 5-8 years of post-qualification experience',
      'Strong knowledge of IndAS, IFRS, and tax regulations',
      'Experience in statutory and tax audits',
      'Excellent communication and client management skills',
      'Team leadership and mentoring abilities'
    ],
    responsibilities: [
      'Plan and execute statutory and tax audits',
      'Review financial statements and ensure compliance',
      'Provide tax advisory services to clients',
      'Supervise and train junior staff',
      'Build and maintain strong client relationships'
    ]
  },
  {
    id: 2,
    title: 'Tax Consultant',
    department: 'Taxation Services',
    location: 'Office Location',
    type: 'Full-time',
    experience: '3-5 years',
    description: 'Handle direct and indirect taxation matters, provide tax planning advice, and ensure compliance.',
    requirements: [
      'CA qualified or CA finalist with taxation expertise',
      'Strong knowledge of Income Tax and GST laws',
      'Experience in tax planning and compliance',
      'Proficiency in tax software and MS Office',
      'Good analytical and problem-solving skills'
    ],
    responsibilities: [
      'Prepare and file income tax and GST returns',
      'Provide tax planning and advisory services',
      'Handle tax assessments and appeals',
      'Research and stay updated on tax regulations',
      'Assist clients with tax-related queries'
    ]
  },
  {
    id: 3,
    title: 'Junior Associate - Audit',
    department: 'Audit & Assurance',
    location: 'Office Location',
    type: 'Full-time',
    experience: '0-2 years',
    description: 'Support audit teams in conducting financial audits and learn professional practices.',
    requirements: [
      'CA finalist or recently qualified CA',
      'Basic understanding of accounting and auditing',
      'Proficiency in MS Excel and accounting software',
      'Willingness to learn and grow',
      'Good communication skills'
    ],
    responsibilities: [
      'Assist in audit fieldwork and documentation',
      'Prepare working papers and schedules',
      'Verify financial records and transactions',
      'Coordinate with clients for information',
      'Learn professional audit standards and practices'
    ]
  },
  {
    id: 4,
    title: 'GST Specialist',
    department: 'Compliance Services',
    location: 'Office Location',
    type: 'Full-time',
    experience: '2-4 years',
    description: 'Manage GST compliance, registrations, and advisory for multiple clients.',
    requirements: [
      'Graduate/Post-graduate with GST expertise',
      'In-depth knowledge of GST laws and regulations',
      'Experience in GST return filing and compliance',
      'Proficiency in GST portal and software',
      'Attention to detail and deadline-oriented'
    ],
    responsibilities: [
      'Handle GST registrations and modifications',
      'Prepare and file GST returns (GSTR-1, 3B, 9)',
      'Reconcile GSTR-2A/2B and manage ITC',
      'Respond to GST notices and queries',
      'Provide GST advisory to clients'
    ]
  }
];

const benefits = [
  'Competitive compensation package',
  'Professional development and CA training support',
  'Work-life balance with flexible arrangements',
  'Modern office with latest technology',
  'Health insurance and wellness programs',
  'Performance-based incentives',
  'Career growth opportunities',
  'Collaborative and supportive culture'
];

export default function CareerPage() {
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    coverLetter: '',
    resume: null as File | null
  });

  const handleApply = (jobTitle: string) => {
    setFormData({ ...formData, position: jobTitle });
    setSelectedJob(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.position) {
      toast.error('Please fill all required fields');
      return;
    }

    // Simulate submission
    toast.success('Application submitted successfully! We will contact you soon.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      position: '',
      experience: '',
      coverLetter: '',
      resume: null
    });
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-[#628ca2] to-[#527a8a] rounded-2xl flex items-center justify-center mx-auto">
              <Briefcase className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl mb-6 tracking-wider">
            CAREER <span className="text-[#628ca2]">OPPORTUNITIES</span>
          </h1>
          <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Join our dynamic team of professionals and build a rewarding career in chartered accountancy.
          </p>
        </motion.div>

        {/* Why Join Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20 bg-gradient-to-br from-[#628ca2]/10 to-[#527a8a]/10 border border-[#628ca2]/20 rounded-2xl p-12"
        >
          <h2 className="text-3xl md:text-4xl mb-8 tracking-wider text-center">
            Why Work With <span className="text-[#628ca2]">Us?</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 text-[#628ca2] flex-shrink-0 mt-1" />
                <span className="text-white/80">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Job Openings */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl mb-12 tracking-wider text-center">
            Current <span className="text-[#628ca2]">Openings</span>
          </h2>
          
          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 border border-[#628ca2]/20 rounded-2xl overflow-hidden hover:bg-white/[0.07] transition-all duration-300"
              >
                {/* Job Header */}
                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl md:text-3xl mb-3">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-white/60">
                        <span className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4" />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          {job.experience}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Button
                        onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                        variant="outline"
                        className="border-[#628ca2]/40 text-[#628ca2] hover:bg-[#628ca2]/10"
                      >
                        {selectedJob === job.id ? 'Hide Details' : 'View Details'}
                      </Button>
                      <Button
                        onClick={() => handleApply(job.title)}
                        className="bg-gradient-to-r from-[#628ca2] to-[#527a8a] hover:from-white hover:to-white hover:text-black"
                      >
                        Apply Now
                      </Button>
                    </div>
                  </div>
                  <p className="text-white/70 leading-relaxed">{job.description}</p>
                </div>

                {/* Expanded Details */}
                {selectedJob === job.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-[#628ca2]/20 p-8 bg-black/30"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-xl mb-4 text-[#628ca2]">Requirements</h4>
                        <ul className="space-y-2">
                          {job.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/70">
                              <span className="text-[#628ca2] mt-1">•</span>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xl mb-4 text-[#628ca2]">Responsibilities</h4>
                        <ul className="space-y-2">
                          {job.responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/70">
                              <span className="text-[#628ca2] mt-1">•</span>
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white/5 border border-[#628ca2]/20 rounded-2xl p-8 md:p-12"
        >
          <h2 className="text-3xl md:text-4xl mb-8 tracking-wider text-center">
            Submit Your <span className="text-[#628ca2]">Application</span>
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 mb-2">Full Name *</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-black border-white/20"
                  required
                />
              </div>
              <div>
                <label className="block text-white/80 mb-2">Email *</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-black border-white/20"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 mb-2">Phone Number *</label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-black border-white/20"
                  required
                />
              </div>
              <div>
                <label className="block text-white/80 mb-2">Position Applied For *</label>
                <Input
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="bg-black border-white/20"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white/80 mb-2">Years of Experience</label>
              <Input
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                placeholder="e.g., 3-5 years"
                className="bg-black border-white/20"
              />
            </div>

            <div>
              <label className="block text-white/80 mb-2">Cover Letter</label>
              <Textarea
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                placeholder="Tell us why you'd be a great fit for this role..."
                className="bg-black border-white/20 min-h-[150px]"
              />
            </div>

            <div>
              <label className="block text-white/80 mb-2">Resume/CV (Please email to dinkarsahni@gmail.com)</label>
              <div className="text-white/60 text-sm p-4 bg-black/50 border border-[#628ca2]/20 rounded-lg">
                Please send your resume to: <a href="mailto:dinkarsahni@gmail.com" className="text-[#628ca2] hover:underline">dinkarsahni@gmail.com</a>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#628ca2] to-[#527a8a] hover:from-white hover:to-white hover:text-black py-6 text-lg tracking-wider"
            >
              <Send className="w-5 h-5 mr-2" />
              SUBMIT APPLICATION
            </Button>
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center text-white/60"
        >
          <p>
            For any queries regarding careers, please contact us at{' '}
            <a href="mailto:dinkarsahni@gmail.com" className="text-[#628ca2] hover:underline">
              dinkarsahni@gmail.com
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
