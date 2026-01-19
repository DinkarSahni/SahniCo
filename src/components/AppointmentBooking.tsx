import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Mail, Phone, FileText, CheckCircle, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Calendar as CalendarComponent } from './ui/calendar';
import { toast } from 'sonner';
import { sendEmail } from './EmailService';

interface AppointmentBookingProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppointmentBooking({ isOpen, onClose }: AppointmentBookingProps) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const serviceTypes = [
    'Tax Consultation',
    'Audit Services',
    'GST Compliance',
    'Financial Advisory',
    'Business Registration',
    'ROC Compliance',
    'General Inquiry'
  ];

  const handleSubmit = async () => {
    if (!selectedDate || !selectedTime || !formData.name || !formData.email || !formData.phone || !formData.serviceType) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);

    const appointmentDetails = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: selectedDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      time: selectedTime,
      serviceType: formData.serviceType,
      message: formData.message
    };

    const emailSubject = 'New Appointment Booking - Sahni & Co.';
    const emailBody = `
      New Appointment Request:
      
      Name: ${appointmentDetails.name}
      Email: ${appointmentDetails.email}
      Phone: ${appointmentDetails.phone}
      
      Date: ${appointmentDetails.date}
      Time: ${appointmentDetails.time}
      Service Type: ${appointmentDetails.serviceType}
      
      Message: ${appointmentDetails.message || 'N/A'}
    `;

    const success = await sendEmail(emailSubject, emailBody, appointmentDetails.email);
    
    if (success) {
      toast.success('Appointment request sent successfully! We will confirm shortly.');
      setStep(4);
      setTimeout(() => {
        onClose();
        resetForm();
      }, 3000);
    } else {
      toast.error('Failed to send appointment request. Please try again.');
    }

    setIsSubmitting(false);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedDate(undefined);
    setSelectedTime('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      serviceType: '',
      message: ''
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-black border border-[#628ca2]/30 rounded-none max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="border-b border-[#628ca2]/20 p-8 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-light tracking-wider mb-2">BOOK APPOINTMENT</h2>
                <p className="text-white/60 font-light">Schedule a consultation with our experts</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Progress Indicator */}
            <div className="p-8 border-b border-[#628ca2]/10">
              <div className="flex items-center justify-between max-w-2xl mx-auto">
                {[1, 2, 3].map((s) => (
                  <React.Fragment key={s}>
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                        step >= s ? 'border-[#628ca2] bg-[#628ca2]/20 text-[#628ca2]' : 'border-white/20 text-white/40'
                      }`}>
                        {s}
                      </div>
                      <span className={`mt-2 text-xs font-light ${step >= s ? 'text-[#628ca2]' : 'text-white/40'}`}>
                        {s === 1 ? 'Date & Time' : s === 2 ? 'Details' : 'Confirm'}
                      </span>
                    </div>
                    {s < 3 && (
                      <div className={`flex-1 h-px mx-4 ${step > s ? 'bg-[#628ca2]' : 'bg-white/20'}`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="flex items-center gap-2 mb-4 text-lg font-light tracking-wider">
                        <Calendar className="w-5 h-5 text-[#628ca2]" />
                        SELECT DATE
                      </h3>
                      <CalendarComponent
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => date < new Date() || date.getDay() === 0}
                        className="border border-[#628ca2]/20 rounded-none p-4"
                      />
                    </div>
                    
                    <div>
                      <h3 className="flex items-center gap-2 mb-4 text-lg font-light tracking-wider">
                        <Clock className="w-5 h-5 text-[#628ca2]" />
                        SELECT TIME
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`p-4 border transition-all font-light ${
                              selectedTime === time
                                ? 'border-[#628ca2] bg-[#628ca2]/20 text-[#628ca2]'
                                : 'border-white/20 hover:border-[#628ca2]/50'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-4">
                    <Button
                      onClick={onClose}
                      variant="outline"
                      className="border-white/30 text-white bg-transparent hover:bg-white hover:text-black"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => setStep(2)}
                      disabled={!selectedDate || !selectedTime}
                      className="bg-[#628ca2] hover:bg-white hover:text-black"
                    >
                      Next
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="flex items-center gap-2 mb-2 font-light">
                        <User className="w-4 h-4 text-[#628ca2]" />
                        Full Name *
                      </label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="bg-black border-white/20"
                        required
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 mb-2 font-light">
                        <Mail className="w-4 h-4 text-[#628ca2]" />
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@example.com"
                        className="bg-black border-white/20"
                        required
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 mb-2 font-light">
                        <Phone className="w-4 h-4 text-[#628ca2]" />
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="bg-black border-white/20"
                        required
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 mb-2 font-light">
                        <FileText className="w-4 h-4 text-[#628ca2]" />
                        Service Type *
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-4 py-2 bg-black border border-white/20 text-white font-light focus:outline-none focus:border-[#628ca2]"
                        required
                      >
                        <option value="">Select a service</option>
                        {serviceTypes.map((service) => (
                          <option key={service} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 mb-2 font-light">
                      <FileText className="w-4 h-4 text-[#628ca2]" />
                      Additional Message (Optional)
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Any specific requirements or questions..."
                      className="bg-black border-white/20 min-h-[120px]"
                    />
                  </div>

                  <div className="flex justify-between gap-4">
                    <Button
                      onClick={() => setStep(1)}
                      variant="outline"
                      className="border-white/30 text-white bg-transparent hover:bg-white hover:text-black"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      className="bg-[#628ca2] hover:bg-white hover:text-black"
                    >
                      Review
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-light tracking-wider mb-6">CONFIRM YOUR APPOINTMENT</h3>
                  
                  <div className="border border-[#628ca2]/20 p-6 space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-white/60 text-sm mb-1">Date</p>
                        <p className="font-light">{selectedDate?.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Time</p>
                        <p className="font-light">{selectedTime}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Name</p>
                        <p className="font-light">{formData.name}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Email</p>
                        <p className="font-light">{formData.email}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Phone</p>
                        <p className="font-light">{formData.phone}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Service Type</p>
                        <p className="font-light">{formData.serviceType}</p>
                      </div>
                    </div>
                    {formData.message && (
                      <div>
                        <p className="text-white/60 text-sm mb-1">Message</p>
                        <p className="font-light">{formData.message}</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-[#628ca2]/10 border border-[#628ca2]/30 p-4">
                    <p className="text-sm font-light text-white/80">
                      <strong className="text-[#628ca2]">Note:</strong> We will send a confirmation email to {formData.email} shortly. 
                      Please check your inbox for appointment details.
                    </p>
                  </div>

                  <div className="flex justify-between gap-4">
                    <Button
                      onClick={() => setStep(2)}
                      variant="outline"
                      className="border-white/30 text-white bg-transparent hover:bg-white hover:text-black"
                      disabled={isSubmitting}
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      className="bg-[#628ca2] hover:bg-white hover:text-black"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Confirm Appointment'}
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                  >
                    <CheckCircle className="w-24 h-24 text-[#628ca2] mx-auto mb-6" />
                  </motion.div>
                  <h3 className="text-2xl font-light tracking-wider mb-4">APPOINTMENT REQUESTED</h3>
                  <p className="text-white/60 font-light mb-8 max-w-md mx-auto">
                    Thank you for choosing Sahni & Co. We have received your appointment request and will send a confirmation shortly.
                  </p>
                  <Button
                    onClick={() => {
                      onClose();
                      resetForm();
                    }}
                    className="bg-[#628ca2] hover:bg-white hover:text-black"
                  >
                    Close
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
