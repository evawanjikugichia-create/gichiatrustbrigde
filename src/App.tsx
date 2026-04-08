import React, { ReactNode } from "react";
import { motion } from "motion/react";
import { 
  CheckCircle2, 
  Eye, 
  Camera, 
  FileText, 
  Search, 
  Sprout, 
  ShieldCheck, 
  MessageCircle, 
  Phone, 
  MapPin,
  ExternalLink,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Building2,
  Briefcase
} from "lucide-react";

const Section = ({ children, className = "", id = "" }: { children: ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`py-20 px-6 ${className}`}>
    <div className="max-w-6xl mx-auto">
      {children}
    </div>
  </section>
);

const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <motion.div 
    whileHover={{ y: -8 }}
    className={`bg-navy-800 p-8 rounded-2xl border border-navy-700 shadow-xl ${className}`}
  >
    {children}
  </motion.div>
);

export default function App() {
  const whatsappLink = "https://wa.me/17012781128?text=Hi%20TrustBridge%2C%20I%20need%20verification%20or%20farm%20monitoring%20services.";
  const upworkLink = "https://www.upwork.com/services/product/admin-customer-support-trusted-on-site-project-oversight-across-east-africa-while-abroad-2007067645411126116?ref=fl_profile";

  return (
    <div className="min-h-screen font-sans selection:bg-whatsapp selection:text-navy-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-navy-900/80 backdrop-blur-md border-b border-navy-700 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-whatsapp w-8 h-8" />
            <span className="text-2xl font-bold tracking-tight">TrustBridge</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-whatsapp transition-colors">Services</a>
            <a href="#monitoring" className="hover:text-whatsapp transition-colors">Monitoring</a>
            <a href="#how-it-works" className="hover:text-whatsapp transition-colors">How It Works</a>
            <a href="#contact" className="hover:text-whatsapp transition-colors">Contact</a>
          </div>
          <a 
            href={whatsappLink}
            className="bg-whatsapp text-navy-900 px-5 py-2 rounded-full font-semibold text-sm hover:scale-105 transition-transform"
          >
            Verify Now
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/80 to-navy-900 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2000" 
            alt="Nairobi Skyline" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              If You Can’t Be There, <span className="text-whatsapp">We Are.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed uppercase tracking-wide font-medium">
              We monitor <span className="text-white border-b-2 border-whatsapp/50">Projects</span>, <span className="text-white border-b-2 border-whatsapp/50">Properties</span> & <span className="text-white border-b-2 border-whatsapp/50">Farms</span>.
            </p>
            <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              We verify work, monitor and oversee operations, and send real proof—photos, videos, and reports to those in the diaspora and be their eyes on the ground.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href={whatsappLink}
                className="w-full sm:w-auto bg-whatsapp text-navy-900 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all shadow-lg shadow-whatsapp/20"
              >
                <MessageCircle size={20} />
                Verify Now
              </a>
              <a 
                href={upworkLink}
                className="w-full sm:w-auto border-2 border-white/20 hover:border-white/40 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all"
              >
                Hire on Upwork
                <ExternalLink size={18} />
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center gap-6 text-slate-400 text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-whatsapp" />
                Trusted on Upwork
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-whatsapp" />
                Nairobi-Based Team
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <Section className="bg-navy-800/50">
        <div className="text-center max-w-3xl mx-auto">
          <AlertCircle className="w-12 h-12 text-whatsapp mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">The Problem</h2>
          <p className="text-xl text-slate-300 leading-relaxed">
            You send money—but you’re not sure the work is done. Construction projects stall, properties are neglected, and farms are mismanaged. For those in the diaspora, being far away means you can’t verify anything.
          </p>
        </div>
      </Section>

      {/* Services Section */}
      <Section id="services">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-slate-400">Tailored verification for your peace of mind.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <Camera className="text-whatsapp w-10 h-10 mb-6" />
            <h3 className="text-xl font-bold mb-3">Basic Check</h3>
            <p className="text-slate-400">High-resolution photos and a concise written report of the current status.</p>
          </Card>
          <Card>
            <Eye className="text-whatsapp w-10 h-10 mb-6" />
            <h3 className="text-xl font-bold mb-3">Video Verification</h3>
            <p className="text-slate-400">Complete video walkthrough with live explanation and specific focus areas.</p>
          </Card>
          <Card>
            <FileText className="text-whatsapp w-10 h-10 mb-6" />
            <h3 className="text-xl font-bold mb-3">Full Inspection</h3>
            <p className="text-slate-400">Detailed audit, worker interviews, and professional recommendations.</p>
          </Card>
        </div>
      </Section>

      {/* Monitoring Section */}
      <Section id="monitoring" className="bg-navy-800/30">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden aspect-video lg:aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000" 
              alt="Comprehensive monitoring" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-navy-900/20" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-whatsapp font-semibold mb-4">
              <ShieldCheck size={24} />
              <span>Comprehensive On-Site Monitoring</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Projects, Properties & Farms. We’ve Got Eyes on Them.</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-navy-800 rounded-xl flex items-center justify-center border border-navy-700">
                  <Briefcase className="text-whatsapp" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Projects</h4>
                  <p className="text-slate-400 text-sm">Construction oversight, renovation tracking, and supply delivery verification.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-navy-800 rounded-xl flex items-center justify-center border border-navy-700">
                  <Building2 className="text-whatsapp" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Properties</h4>
                  <p className="text-slate-400 text-sm">Tenant verification, maintenance checks, and vacant property security audits.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-navy-800 rounded-xl flex items-center justify-center border border-navy-700">
                  <Sprout className="text-whatsapp" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Farms</h4>
                  <p className="text-slate-400 text-sm">Crop progress, harvest supervision, and worker accountability reports.</p>
                </div>
              </div>
            </div>

            <a 
              href={whatsappLink}
              className="mt-10 inline-flex items-center gap-2 bg-whatsapp text-navy-900 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform"
            >
              Start Monitoring
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </Section>

      {/* How It Works */}
      <Section id="how-it-works">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-slate-400">Simple, transparent, and fast process.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: "1", title: "Request", desc: "Tell us what you need verified via WhatsApp or Upwork.", icon: MessageCircle },
            { step: "2", title: "We Visit", desc: "Our local team travels to the site anywhere in Kenya.", icon: MapPin },
            { step: "3", title: "We Verify", desc: "We document everything with photos, videos, and notes.", icon: Search },
            { step: "4", title: "Get Proof", desc: "Receive your report and media within 24-48 hours.", icon: FileText },
          ].map((item, i) => (
            <div key={i} className="text-center p-6">
              <div className="w-16 h-16 bg-navy-800 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-navy-700 relative">
                <item.icon className="text-whatsapp w-8 h-8" />
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-whatsapp text-navy-900 rounded-full text-xs font-bold flex items-center justify-center">
                  {item.step}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Real Example */}
      <Section className="bg-navy-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-navy-900 p-8 md:p-12 rounded-3xl border border-navy-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <TrendingUp size={120} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">
              <TrendingUp className="text-whatsapp" />
              Real Example
            </h2>
            <div className="space-y-6 relative z-10">
              <div className="flex gap-4">
                <div className="w-1 bg-whatsapp/30 rounded-full" />
                <p className="text-lg text-slate-300 italic">"Client abroad believed farm harvest was low based on manager reports."</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="bg-navy-800 p-6 rounded-2xl border border-navy-700">
                  <h4 className="text-whatsapp font-bold mb-2 uppercase text-xs tracking-widest">Our Finding</h4>
                  <p className="text-slate-200">Actual output was 40% higher than reported. We caught the discrepancy on-site.</p>
                </div>
                <div className="bg-navy-800 p-6 rounded-2xl border border-navy-700">
                  <h4 className="text-whatsapp font-bold mb-2 uppercase text-xs tracking-widest">Result</h4>
                  <p className="text-slate-200">Client recovered lost income and implemented new oversight protocols.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Why Trust Us */}
      <Section>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center md:text-left">Why Trust Us</h2>
            <div className="space-y-6">
              {[
                { title: "Independent Verification", desc: "We work for you, not the site manager or workers." },
                { title: "Your Eyes on the Ground", desc: "Nairobi-based team providing real-time visibility for the diaspora." },
                { title: "Confidential & Reliable", desc: "Your data and reports are strictly private." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 bg-whatsapp/10 rounded-lg flex items-center justify-center">
                    <ShieldCheck className="text-whatsapp" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-slate-400 text-sm text-center md:text-left">
              Also available on Upwork for secure escrow payments and verified reviews.
            </p>
          </div>
          <div className="bg-navy-800 p-10 rounded-3xl border border-navy-700 text-center">
            <h3 className="text-2xl font-bold mb-6">Stop Guessing. Know the Truth.</h3>
            <p className="text-slate-300 mb-8">Join dozens of clients abroad who now have complete visibility into their Kenyan projects.</p>
            <a 
              href={whatsappLink}
              className="block w-full bg-whatsapp text-navy-900 py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all"
            >
              Get Proof Now
            </a>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="bg-navy-900 border-t border-navy-700">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
            <p className="text-slate-400 mb-8">We conduct verification across Kenya. Reach out for a custom quote.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Phone className="text-whatsapp" size={20} />
                <a href="tel:+254700505518" className="text-xl font-semibold hover:text-whatsapp transition-colors">+254 700 505 518</a>
              </div>
              <div className="flex items-center gap-4">
                <MessageCircle className="text-whatsapp" size={20} />
                <span className="text-slate-200">WhatsApp: +1 701 278 1128</span>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="text-whatsapp" size={20} />
                <span className="text-slate-200">Nairobi, Kenya</span>
              </div>
            </div>
          </div>
          <div className="bg-navy-800 p-8 rounded-2xl border border-navy-700">
            <h3 className="text-xl font-bold mb-6">Quick Inquiry</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full bg-navy-900 border border-navy-700 rounded-lg p-3 focus:outline-none focus:border-whatsapp transition-colors"
              />
              <textarea 
                placeholder="What do you need verified?" 
                rows={4}
                className="w-full bg-navy-900 border border-navy-700 rounded-lg p-3 focus:outline-none focus:border-whatsapp transition-colors"
              ></textarea>
              <button className="w-full bg-whatsapp text-navy-900 font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all">
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-navy-950 border-t border-navy-800 text-center">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <ShieldCheck className="text-whatsapp w-6 h-6" />
            <span className="text-xl font-bold">TrustBridge</span>
          </div>
            <p className="text-slate-500 text-sm mb-6">Work with us via WhatsApp or Upwork for secure, reliable on-site monitoring of projects, properties, and farms.</p>
          <div className="flex justify-center gap-6 text-sm font-medium">
            <a href={whatsappLink} className="text-whatsapp hover:underline">WhatsApp</a>
            <a href={upworkLink} className="text-slate-300 hover:text-white transition-colors">Upwork Profile</a>
          </div>
          <p className="mt-10 text-slate-600 text-xs">© {new Date().getFullYear()} TrustBridge Verification Services. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <motion.a
        href={whatsappLink}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 bg-whatsapp text-white p-4 rounded-full shadow-2xl shadow-whatsapp/40 flex items-center justify-center"
      >
        <MessageCircle size={32} fill="currentColor" />
      </motion.a>
    </div>
  );
}
