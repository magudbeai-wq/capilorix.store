import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, ShieldCheck, Building } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Brand Review Submission / Affiliate Partnership',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(`${formData.message}\n\n— ${formData.name} (${formData.email})`);
    window.location.href = `mailto:editorial@capilorix.store?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left bg-[#FAF7F2] text-[#211D19]">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-[#75592F] text-xs font-semibold uppercase tracking-wider mb-4">
          <Mail className="w-3.5 h-3.5 text-[#84683C]" />
          <span>Contact &amp; Inquiries</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#211D19] mb-4">
          Contact the Editorial Team
        </h1>
        <p className="text-sm text-[#4F4A46] max-w-xl mx-auto font-light leading-relaxed">
          For affiliate network managers, brands, and readers. Email is the fastest way to reach us.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Contact Info Sidebar */}
        <div className="md:col-span-5 space-y-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs space-y-5">
            <h2 className="text-base font-bold text-[#211D19] font-serif flex items-center gap-2">
              <Building className="w-4 h-4 text-[#84683C]" />
              <span>Publisher Information</span>
            </h2>

            <div className="space-y-4 text-xs text-[#4F4A46]">
              <div>
                <span className="text-[#6F655B] block uppercase font-semibold text-xs font-mono">Domain</span>
                <span className="font-mono text-[#75592F] font-bold text-sm">capilorix.store</span>
              </div>

              <div>
                <span className="text-[#6F655B] block uppercase font-semibold text-xs font-mono">Affiliate &amp; Network Inquiries</span>
                <span className="font-mono text-[#211D19]">partners@capilorix.store</span>
              </div>

              <div>
                <span className="text-[#6F655B] block uppercase font-semibold text-xs font-mono">Editorial Team</span>
                <span className="font-mono text-[#211D19]">editorial@capilorix.store</span>
              </div>

              <div>
                <span className="text-[#6F655B] block uppercase font-semibold text-xs font-mono">Response Window</span>
                <span className="text-[#3D7055] font-semibold">We reply as soon as we can; no guaranteed response time</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F5EFE6] text-xs text-[#6F655B] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#3D7055] inline mr-1 -mt-0.5" />
              <span>We choose which products to cover independently; sending a sample does not guarantee coverage.</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-7">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#3D7055] mx-auto" />
                <h3 className="text-xl font-serif font-bold text-[#211D19]">Your email app should open</h3>
                <p className="text-xs text-[#4F4A46] max-w-sm mx-auto">
                  We opened a pre-filled email to editorial@capilorix.store in your mail app — please press send there to deliver it. If nothing opened, email us directly at editorial@capilorix.store.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#211D19] uppercase tracking-wider mb-1.5 font-mono">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Alexandra Croft"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE] text-xs text-[#211D19] placeholder-[#6F655B] focus:outline-none focus:border-[#84683C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#211D19] uppercase tracking-wider mb-1.5 font-mono">
                    Business / Personal Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g., alexandra@luxurybeauty.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE] text-xs text-[#211D19] placeholder-[#6F655B] focus:outline-none focus:border-[#84683C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#211D19] uppercase tracking-wider mb-1.5 font-mono">
                    Inquiry Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE] text-xs text-[#211D19] focus:outline-none focus:border-[#84683C]"
                  >
                    <option value="Brand Review Submission / Affiliate Partnership">Brand Review Submission / Affiliate Partnership</option>
                    <option value="CJ Affiliate Network Direct Relations">CJ Affiliate Network Direct Relations</option>
                    <option value="Editorial Correction or Price Update">Editorial Correction or Price Update</option>
                    <option value="Reader Question / Regimen Guidance">Reader Question / Regimen Guidance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#211D19] uppercase tracking-wider mb-1.5 font-mono">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details regarding your request, merchant campaign, or question..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE] text-xs text-[#211D19] placeholder-[#6F655B] focus:outline-none focus:border-[#84683C]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#211D19] hover:bg-[#84683C] text-white text-xs font-bold tracking-wide transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Inquiry to Editorial Desk</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
