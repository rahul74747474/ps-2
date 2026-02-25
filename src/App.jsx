import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  ShieldCheck, 
  Users, 
  Palette, 
  Music, 
  BookOpen, 
  Sun, 
  Cloud, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Menu, 
  X,
  CheckCircle2,
  Camera,
  ArrowRight,
  GraduationCap
} from 'lucide-react';

// --- Styled Components / Design Tokens ---
const COLORS = {
  primary: '#FFB6C1', // soft pink
  secondary: '#87CEFA', // sky blue
  accent: '#FFD580', // soft yellow
  background: '#FFF8F0', // cream
  text: '#333333',
  white: '#FFFFFF'
};

// --- Framer-like simple animations ---
const floatAnimation = `
  @keyframes float {
    0% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(5deg); }
    100% { transform: translateY(0px) rotate(0deg); }
  }
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  .animate-float-slow {
    animation: float 8s ease-in-out infinite;
  }
  .animate-float-reverse {
    animation: float 7s ease-in-out infinite reverse;
  }
`;

// --- Shared UI Components ---

const Button = ({ children, variant = 'primary', className = '', onClick }) => {
  const baseStyles = "px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md flex items-center justify-center gap-2";
  const variants = {
    primary: `bg-[#FFB6C1] text-white hover:bg-[#ff9eb0]`,
    secondary: `border-2 border-[#87CEFA] text-[#87CEFA] hover:bg-[#87CEFA] hover:text-white`,
    accent: `bg-[#FFD580] text-[#333333] hover:bg-[#ffcb66]`,
    white: `bg-white text-[#333333] hover:bg-gray-50`
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const SectionHeading = ({ title, subtitle, centered = true }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-nunito">{title}</h2>
    <div className={`h-1.5 w-24 bg-[#FFB6C1] rounded-full mb-4 ${centered ? 'mx-auto' : ''}`}></div>
    {subtitle && <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">{subtitle}</p>}
  </div>
);

const Card = ({ children, className = "", hover = true }) => (
  <div className={`bg-white rounded-[24px] p-8 shadow-sm transition-all duration-300 ${hover ? 'hover:shadow-xl hover:-translate-y-2' : ''} ${className}`}>
    {children}
  </div>
);

// --- Page Components ---

const Home = ({ setPage }) => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-[#FFB6C1]/20 via-[#FFD580]/20 to-[#87CEFA]/20 pt-20 px-6">
        {/* Floating Decorative Elements */}
        <div className="absolute top-20 left-10 text-[#FFD580] opacity-40 animate-float">
          <Sun size={80} />
        </div>
        <div className="absolute bottom-40 right-20 text-[#87CEFA] opacity-30 animate-float-slow">
          <Cloud size={100} />
        </div>
        <div className="absolute top-1/2 left-1/4 text-[#FFB6C1] opacity-20 animate-float-reverse">
          <Star size={40} />
        </div>

        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-[#FFB6C1] font-bold text-sm tracking-widest uppercase">
              Welcome to Little Dreams
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-800 leading-tight">
              Where Little Minds <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB6C1] to-[#FFD580]">Grow Big Dreams 🌱</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
              A nurturing environment where curiosity meets creativity. We provide a safe, joyful space for your child's first steps into the world of learning.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => setPage('admissions')}>Enroll Now</Button>
              <Button variant="secondary" onClick={() => setPage('contact')}>Book a Visit</Button>
            </div>
          </div>
          <div className="relative">
             <div className="bg-[#FFB6C1] rounded-[40px] w-full aspect-square overflow-hidden shadow-2xl rotate-3 transform transition hover:rotate-0 duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=800" 
                  alt="Kids Playing" 
                  className="w-full h-full object-cover -rotate-3 hover:scale-110 transition duration-700"
                />
             </div>
             {/* Decorative Badges */}
             <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="bg-[#87CEFA] p-2 rounded-full text-white"><Heart size={20} /></div>
                  <div>
                    <p className="font-bold text-sm">Nurturing Care</p>
                    <p className="text-xs text-gray-500">100% Safety Focus</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#FFF8F0]">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Why Parents Trust Us" 
            subtitle="We understand that choosing a preschool is one of the most important decisions you'll make for your child."
          />
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <ShieldCheck className="text-[#87CEFA]" />, title: "Safety First", desc: "CCTV surveillance and child-proof environment.", color: "bg-[#87CEFA]/10" },
              { icon: <Users className="text-[#FFB6C1]" />, title: "Expert Staff", desc: "Certified educators with a passion for early childhood.", color: "bg-[#FFB6C1]/10" },
              { icon: <Palette className="text-[#FFD580]" />, title: "Creative Play", desc: "Learning through arts, crafts, and imagination.", color: "bg-[#FFD580]/10" },
              { icon: <GraduationCap className="text-green-400" />, title: "Holistic Growth", desc: "Focusing on social, emotional, and cognitive skills.", color: "bg-green-50" },
            ].map((item, i) => (
              <Card key={i} className="text-center group">
                <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform`}>
                  {React.cloneElement(item.icon, { size: 32 })}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <SectionHeading title="Our Learning Programs" subtitle="Tailored curricula designed for every milestone of your child's early years." />
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Playgroup", age: "1.5 - 2.5 Years", img: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=400", bg: "from-[#FFB6C1]/20 to-[#FFB6C1]/5" },
              { title: "Nursery", age: "2.5 - 3.5 Years", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400", bg: "from-[#87CEFA]/20 to-[#87CEFA]/5" },
              { title: "Kindergarten", age: "3.5 - 5 Years", img: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=400", bg: "from-[#FFD580]/20 to-[#FFD580]/5" }
            ].map((prog, i) => (
              <div key={i} className={`group relative bg-gradient-to-b ${prog.bg} rounded-[32px] overflow-hidden p-8 border border-white/50 shadow-lg hover:shadow-2xl transition-all`}>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">{prog.title}</h3>
                  <span className="bg-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-gray-500 shadow-sm">{prog.age}</span>
                </div>
                <div className="h-48 rounded-2xl overflow-hidden mb-6 shadow-inner">
                  <img src={prog.img} alt={prog.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <p className="text-gray-600 mb-6">Fostering discovery through sensory play and collaborative activities.</p>
                <Button variant="white" className="w-full" onClick={() => setPage('programs')}>Learn More <ChevronRight size={18}/></Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Activities */}
      <section className="py-24 bg-[#FFF8F0]">
        <div className="container mx-auto px-6">
          <SectionHeading title="A Day at Little Dreams" subtitle="Every day is a new adventure filled with discovery and laughter." />
          <div className="flex flex-wrap justify-center gap-12">
            {[
              { icon: <Palette size={40}/>, label: "Art & Craft", color: "text-pink-400" },
              { icon: <BookOpen size={40}/>, label: "Story Time", color: "text-blue-400" },
              { icon: <Sun size={40}/>, label: "Outdoor Play", color: "text-yellow-400" },
              { icon: <Music size={40}/>, label: "Music & Dance", color: "text-purple-400" }
            ].map((act, i) => (
              <div key={i} className="text-center group cursor-pointer">
                <div className="w-32 h-32 rounded-full bg-white shadow-md flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-xl group-hover:bg-[#FFB6C1] group-hover:text-white group-hover:scale-110">
                  <div className={`${act.color} group-hover:text-white`}>{act.icon}</div>
                </div>
                <span className="font-bold text-gray-700">{act.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading title="Parents' Love" subtitle="Hear from families who have started their journey with us." />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Sarah Jenkins", role: "Mother of Lily (4yr)", text: "The growth I've seen in Lily's confidence and social skills is remarkable. The teachers truly care about her unique personality.", img: "https://i.pravatar.cc/150?u=sarah" },
              { name: "David Chen", role: "Father of Leo (2.5yr)", text: "Little Dreams feels like a second home. We never worry when Leo is there because we know he's safe, happy, and learning.", img: "https://i.pravatar.cc/150?u=david" }
            ].map((t, i) => (
              <Card key={i} className="flex gap-6 items-start bg-[#87CEFA]/5 border border-[#87CEFA]/10">
                <img src={t.img} className="w-20 h-20 rounded-2xl object-cover shadow-md" alt={t.name}/>
                <div>
                  <p className="italic text-gray-600 mb-4">"{t.text}"</p>
                  <h4 className="font-bold text-gray-800">{t.name}</h4>
                  <p className="text-sm text-[#87CEFA]">{t.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-[#FFD580] rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-10 text-white/40 animate-float"><Cloud size={100}/></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-gray-800 font-nunito">Start Your Child's Journey Today!</h2>
              <p className="text-xl mb-12 text-gray-700 max-w-2xl mx-auto">Join our community and watch your child bloom in a world of imagination and discovery.</p>
              <div className="flex flex-wrap justify-center gap-6">
                <Button className="bg-gray-800 text-white hover:bg-black shadow-2xl px-12 py-5 text-lg" onClick={() => setPage('admissions')}>Schedule a Visit Now</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const About = () => (
  <div className="pt-24 min-h-screen bg-[#FFF8F0]">
    <div className="container mx-auto px-6 py-12">
      <SectionHeading title="About Our Family" subtitle="Building a foundation of trust, love, and lifelong learning." />
      
      <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <h3 className="text-3xl font-bold mb-6 text-gray-800">Our Mission</h3>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            At Little Dreams, we believe that every child is unique and deserves a nurturing environment that respects their individual pace of development. 
            Our mission is to foster a love for learning through play, creativity, and exploration.
          </p>
          <div className="space-y-4">
            {['Safety and well-being as our #1 priority', 'Inclusive and diverse community', 'Curiosity-led learning curriculum'].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-[#FFB6C1]" size={24} />
                <span className="font-semibold text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-[#87CEFA]/20 p-8 rounded-[40px]">
          <img src="https://images.unsplash.com/photo-1491309055486-24ae511c15c7?auto=format&fit=crop&q=80&w=800" alt="About" className="rounded-[32px] shadow-xl w-full h-[400px] object-cover" />
        </div>
      </div>

      <div className="mb-24">
        <SectionHeading title="Our Wonderful Educators" subtitle="Passionate experts dedicated to your child's growth." />
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { name: "Ms. Emily", role: "Principal", bio: "15+ years in Early Childhood Ed." },
            { name: "Mr. Lucas", role: "Lead Teacher", bio: "Expert in Montessori methods." },
            { name: "Ms. Clara", role: "Art Specialist", bio: "Loves bringing colors to life." },
            { name: "Ms. Sophie", role: "Sports Coach", bio: "Promoting healthy active lifestyles." }
          ].map((t, i) => (
            <Card key={i} className="text-center group">
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-[#FFB6C1] group-hover:scale-110 transition duration-300">
                <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt={t.name} />
              </div>
              <h4 className="text-xl font-bold">{t.name}</h4>
              <p className="text-[#87CEFA] font-semibold mb-2">{t.role}</p>
              <p className="text-sm text-gray-500">{t.bio}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Programs = () => {
  const [filter, setFilter] = useState('all');
  const progs = [
    { title: "Playgroup", cat: "toddler", age: "1.5-2.5yrs", desc: "Sensory exploration and social interaction through guided play." },
    { title: "Nursery", cat: "preschool", age: "2.5-3.5yrs", desc: "Developing language skills and building foundational motor skills." },
    { title: "LKG", cat: "kinder", age: "3.5-4.5yrs", desc: "Introduction to structured learning, phonics, and logical thinking." },
    { title: "UKG", cat: "kinder", age: "4.5-5.5yrs", desc: "School readiness program focusing on math and literacy." },
  ];

  const filtered = filter === 'all' ? progs : progs.filter(p => p.cat === filter);

  return (
    <div className="pt-24 min-h-screen bg-[#FFF8F0]">
      <div className="container mx-auto px-6 py-12">
        <SectionHeading title="Learning Paths" subtitle="Explore our age-appropriate programs." />
        
        <div className="flex justify-center gap-4 mb-12">
          {['all', 'toddler', 'preschool', 'kinder'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-8 py-2 rounded-full font-bold transition-all ${filter === f ? 'bg-[#FFB6C1] text-white shadow-lg' : 'bg-white text-gray-500'}`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((p, i) => (
            <Card key={i} className="flex flex-col border-b-8 border-[#FFB6C1]">
              <span className="text-xs font-bold text-[#87CEFA] tracking-tighter uppercase mb-2">{p.age}</span>
              <h3 className="text-2xl font-bold mb-4">{p.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{p.desc}</p>
              <div className="flex items-center gap-2 text-gray-400 font-bold text-sm">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                Enrollment Open
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

const Admissions = () => {
  const [step, setStep] = useState(1);
  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <SectionHeading title="Join Our School" subtitle="Follow these simple steps to secure your child's future." />
        
        {/* Stepper UI */}
        <div className="flex justify-between items-center mb-16 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -z-10 transform -translate-y-1/2"></div>
          <div className={`absolute top-1/2 left-0 h-1 bg-[#FFB6C1] -z-10 transition-all duration-500 transform -translate-y-1/2`} style={{ width: `${(step-1) * 50}%` }}></div>
          {[1, 2, 3].map(s => (
            <div key={s} className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 shadow-md ${step >= s ? 'bg-[#FFB6C1] text-white' : 'bg-white text-gray-300'}`}>
              {step > s ? <CheckCircle2 size={24}/> : s}
            </div>
          ))}
        </div>

        <Card className="shadow-2xl border border-gray-100">
          {step === 1 && (
            <div className="animate-in slide-in-from-right duration-500">
              <h3 className="text-2xl font-bold mb-6">Step 1: Inquiry</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Child's Name</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-[#FFB6C1]/20 outline-none" placeholder="Enter name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Date of Birth</label>
                  <input type="date" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-[#FFB6C1]/20 outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Parent's Email</label>
                  <input type="email" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-[#FFB6C1]/20 outline-none" placeholder="email@example.com" />
                </div>
              </div>
              <Button className="mt-8 w-full" onClick={() => setStep(2)}>Continue to Next Step</Button>
            </div>
          )}
          {step === 2 && (
            <div className="animate-in slide-in-from-right duration-500">
              <h3 className="text-2xl font-bold mb-6">Step 2: Book a Visit</h3>
              <p className="text-gray-600 mb-8">Choose a convenient date to tour our campus and meet the staff.</p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {['Mon 10am', 'Tue 11am', 'Wed 2pm', 'Thu 10am', 'Fri 4pm', 'Sat 10am'].map(slot => (
                  <button key={slot} className="px-4 py-3 rounded-xl border-2 border-gray-100 hover:border-[#FFB6C1] hover:bg-[#FFB6C1]/5 font-semibold text-gray-700">{slot}</button>
                ))}
              </div>
              <div className="flex gap-4">
                <Button variant="secondary" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                <Button className="flex-1" onClick={() => setStep(3)}>Confirm Visit</Button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="text-center py-8 animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-3xl font-bold mb-4">Application Sent!</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">Thank you for your interest in Little Dreams. Our admissions officer will contact you within 24 hours.</p>
              <Button onClick={() => setStep(1)}>Submit Another Inquiry</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

const Contact = () => (
  <div className="pt-24 min-h-screen bg-[#FFF8F0]">
    <div className="container mx-auto px-6 py-12">
      <SectionHeading title="Get In Touch" subtitle="We're here to answer any questions you might have." />
      
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <Card className="p-10">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="First Name" className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-[#87CEFA]/20 outline-none" />
              <input type="text" placeholder="Last Name" className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-[#87CEFA]/20 outline-none" />
            </div>
            <input type="email" placeholder="Email Address" className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-[#87CEFA]/20 outline-none" />
            <textarea placeholder="Your Message" rows="5" className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-[#87CEFA]/20 outline-none"></textarea>
            <Button className="w-full bg-[#87CEFA] hover:bg-[#68b7e8]">Send Message</Button>
          </form>
        </Card>

        <div className="space-y-8">
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 rounded-2xl bg-[#FFB6C1]/20 flex items-center justify-center text-[#FFB6C1] shrink-0">
              <MapPin size={28} />
            </div>
            <div>
              <h4 className="font-bold text-xl mb-1">Our Location</h4>
              <p className="text-gray-600">123 Sunshine Avenue, Blossom District, <br />Childhood City, 56789</p>
            </div>
          </div>
          
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 rounded-2xl bg-[#FFD580]/20 flex items-center justify-center text-[#FFD580] shrink-0">
              <Phone size={28} />
            </div>
            <div>
              <h4 className="font-bold text-xl mb-1">Phone Number</h4>
              <p className="text-gray-600">+1 (555) 123-4567</p>
              <p className="text-sm text-gray-400">Available Mon-Fri, 8am-4pm</p>
            </div>
          </div>

          <div className="flex items-start gap-6">
            <div className="w-14 h-14 rounded-2xl bg-[#87CEFA]/20 flex items-center justify-center text-[#87CEFA] shrink-0">
              <Mail size={28} />
            </div>
            <div>
              <h4 className="font-bold text-xl mb-1">Email Us</h4>
              <p className="text-gray-600">hello@littledreams.edu</p>
            </div>
          </div>

          <div className="rounded-[32px] overflow-hidden shadow-lg h-64 bg-gray-200">
             {/* Simple Map Placeholder */}
             <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-400 flex-col">
                <MapPin size={48} className="mb-2" />
                <span className="font-bold">Interactive Map Component</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Gallery = () => (
  <div className="pt-24 min-h-screen bg-white">
    <div className="container mx-auto px-6 py-12">
      <SectionHeading title="Captured Moments" subtitle="Take a peek inside our colorful world." />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[1,2,3,4,5,6,7,8].map((img, i) => (
          <div key={i} className={`relative overflow-hidden rounded-[24px] group cursor-pointer shadow-md ${i % 3 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
             <img src={`https://images.unsplash.com/photo-${1500000000000 + (i*100000)}?auto=format&fit=crop&q=80&w=600`} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <div className="text-white">
                   <Camera className="mb-2" size={24} />
                   <p className="font-bold">Learning is Fun</p>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [page, setPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderPage = () => {
    switch(page) {
      case 'home': return <Home setPage={setPage} />;
      case 'about': return <About />;
      case 'programs': return <Programs />;
      case 'gallery': return <Gallery />;
      case 'admissions': return <Admissions />;
      case 'contact': return <Contact />;
      default: return <Home setPage={setPage} />;
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'programs', label: 'Programs' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'contact', label: 'Contact' },
  ];

  const navigate = (id) => {
    setPage(id);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] font-sans text-gray-800">
      <style>{floatAnimation}</style>
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => navigate('home')}>
            <div className="w-12 h-12 bg-gradient-to-tr from-[#FFB6C1] to-[#FFD580] rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
              <Sun size={28} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight font-nunito text-gray-800">Little Dreams</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <button 
                key={link.id} 
                onClick={() => navigate(link.id)}
                className={`text-lg font-bold transition-colors ${page === link.id ? 'text-[#FFB6C1]' : 'text-gray-500 hover:text-[#FFB6C1]'}`}
              >
                {link.label}
              </button>
            ))}
            <Button onClick={() => navigate('admissions')}>Enroll Now</Button>
          </div>

          {/* Mobile Nav Trigger */}
          <button className="lg:hidden text-gray-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl animate-in slide-in-from-top duration-300">
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map(link => (
                <button 
                  key={link.id} 
                  onClick={() => navigate(link.id)}
                  className={`text-2xl font-bold ${page === link.id ? 'text-[#FFB6C1]' : 'text-gray-600'}`}
                >
                  {link.label}
                </button>
              ))}
              <Button onClick={() => navigate('admissions')} className="w-full">Enroll Now</Button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-[#FFB6C1] rounded-xl flex items-center justify-center text-white">
                  <Sun size={20} />
                </div>
                <span className="text-2xl font-bold">Little Dreams</span>
              </div>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Nurturing young minds through play and discovery. Every child's journey starts with a dream.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-[#FFB6C1] transition-colors cursor-pointer">
                  <Users size={18} />
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-[#87CEFA] transition-colors cursor-pointer">
                  <Camera size={18} />
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-[#FFD580] transition-colors cursor-pointer text-gray-800">
                  <Star size={18} />
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-xl mb-8">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="hover:text-white cursor-pointer" onClick={() => navigate('about')}>About Us</li>
                <li className="hover:text-white cursor-pointer" onClick={() => navigate('programs')}>Programs</li>
                <li className="hover:text-white cursor-pointer" onClick={() => navigate('gallery')}>Gallery</li>
                <li className="hover:text-white cursor-pointer" onClick={() => navigate('admissions')}>Admissions</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-8">Programs</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="hover:text-white cursor-pointer">Playgroup</li>
                <li className="hover:text-white cursor-pointer">Nursery</li>
                <li className="hover:text-white cursor-pointer">Kindergarten</li>
                <li className="hover:text-white cursor-pointer">Summer Camps</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-8">Newsletter</h4>
              <p className="text-gray-400 mb-6">Stay updated with our events and activities.</p>
              <div className="relative">
                <input type="email" placeholder="Email Address" className="w-full bg-gray-700 border-none rounded-2xl p-4 text-white focus:ring-2 focus:ring-[#FFB6C1] outline-none" />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#FFB6C1] text-white p-2 rounded-xl">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-12 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>&copy; 2024 Little Dreams Preschool. All Rights Reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <span className="hover:text-white cursor-pointer">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}