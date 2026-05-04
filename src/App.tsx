import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Server, Cpu, Monitor, PhoneCall, 
  Wind, Thermometer, Wrench, Mail, MapPin, 
  ChevronRight, Network
} from 'lucide-react';

// --- Components ---

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', href: '#home' },
    { name: 'Hakkımda', href: '#about' },
    { name: 'Yetkinliklerim', href: '#skills' },
    { name: 'Deneyimler', href: '#experience' },
    { name: 'Eğitim', href: '#education' },
    { name: 'İletişim', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-gray-950/80 backdrop-blur-md border-b border-gray-800 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <span className="text-cyan-400">Furkan</span>
          <span className="text-white">Toprak</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-gray-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-gray-900 border-b border-gray-800 absolute w-full"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-gray-300 hover:text-cyan-400"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-900/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-800/50 border border-gray-700 text-sm font-medium text-cyan-400 w-fit">
            Merhaba, Ben Furkan
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
            HVAC & BT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              Teknisyeni
            </span>
          </h1>
          
          <p className="text-lg text-gray-400 max-w-lg leading-relaxed">
            Çukurova Üniversitesi İklimlendirme ve Soğutma Teknolojisi öğrencisiyim. İklimlendirme sistemlerinin inceliklerini saha tecrübeleri ve bilişim yetkinlikleriyle profesyonelliğe taşıyorum.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#skills" className="px-8 py-3.5 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-all flex items-center gap-2">
              Yetkinliklerim <ChevronRight size={18} />
            </a>
            <a href="#contact" className="px-8 py-3.5 rounded-full bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-medium transition-all">
              İletişime Geç
            </a>
          </div>
        </motion.div>

        {/* Abstract 3D/Illustration element representation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative h-[400px] lg:h-[500px] w-full flex justify-center items-center"
        >
          <div className="relative w-full max-w-md aspect-square">
            {/* Server/Computer Float */}
            <motion.div 
              animate={{ y: [0, -15, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 right-10 bg-gray-800/80 backdrop-blur-lg border border-gray-700 p-6 rounded-2xl shadow-2xl flex items-center justify-center text-blue-400"
            >
              <Server size={48} strokeWidth={1.5} />
            </motion.div>
            
            {/* AC/HVAC Float */}
            <motion.div 
              animate={{ y: [0, 20, 0] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-10 left-10 bg-gray-800/80 backdrop-blur-lg border border-gray-700 p-6 rounded-2xl shadow-2xl flex items-center justify-center text-cyan-400"
            >
              <Wind size={48} strokeWidth={1.5} />
            </motion.div>

            {/* Middle connecting element */}
            <div className="absolute inset-0 m-auto w-32 h-32 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-full blur-2xl opacity-50"></div>
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute inset-0 m-auto w-40 h-40 border border-gray-600 border-dashed rounded-full"
            ></motion.div>
            
             <motion.div 
              animate={{ scale: [1, 1.05, 1] }} 
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute inset-0 m-auto w-24 h-24 bg-gray-900 border-2 border-cyan-500 rounded-xl shadow-[0_0_30px_rgba(6,182,212,0.3)] flex items-center justify-center z-10"
            >
              <Wrench size={32} className="text-cyan-400" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeading({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <div className="mb-16 text-center">
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-cyan-500 font-semibold tracking-wider uppercase text-sm"
      >
        {subtitle}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-4xl font-bold text-white mt-2"
      >
        {title}
      </motion.h2>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-gray-900 border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-800 border border-gray-700 relative">
              {/* Fallback pattern instead of loading an external image that might break */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <div className="grid grid-cols-6 gap-2 opacity-10">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-sm bg-cyan-400"></div>
                  ))}
                </div>
              </div>
              
              {/* Overlay Stat box */}
              <div className="absolute -bottom-6 -right-6 bg-cyan-600 text-white p-6 rounded-xl shadow-xl hidden md:block">
                <p className="text-2xl font-bold">Çözüm Odaklı</p>
                <p className="text-sm font-medium opacity-90 mt-1">Teknik Disiplin</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading subtitle="Hakkımda" title="Teoriden Sahaya, Teknik Birleşim" />
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                <strong>Çukurova Üniversitesi İklimlendirme ve Soğutma Teknolojisi</strong> bölümü öğrencisiyim. Eğitim sürecim boyunca teorik bilgilerimi, split klima sistemlerinin montajı, bakımı ve arıza tespiti süreçlerinde kazandığım saha tecrübeleriyle pekiştirdim. Teknik operasyonlarda çözüm odaklı ve disiplinli bir çalışmaya sahibim.
              </p>
              <p>
                Teknik donanımımı; katı, sıvı ve gaz yakıtlı kalorifer ateşçiliği ile havuz suyu operatörlüğü sertifikalarıyla destekledim. Kariyer hedefim, saha tecrübemi DGS aracılığıyla <strong>Makine Mühendisliği</strong> lisans eğitimiyle birleştirerek profesyonel mühendislik vizyonu kazanmaktır.
              </p>
              
              <div className="pt-6 grid grid-cols-2 gap-6 border-t border-gray-800">
                <div>
                  <h4 className="text-white font-semibold flex items-center gap-2 mb-2">
                    <Thermometer className="text-cyan-400" size={20} /> HVAC Yetkinliği
                  </h4>
                  <p className="text-sm">Split sistem kliması, arıza tespiti, periyodik bakım ve onarım.</p>
                </div>
                <div>
                  <h4 className="text-white font-semibold flex items-center gap-2 mb-2">
                    <Network className="text-blue-500" size={20} /> BT & Çeşitlilik
                  </h4>
                  <p className="text-sm">Bilgisayar destek, web tasarımı, ön muhasebe ve iş araçları kullanımı.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const hvacSkills = [
    { title: 'İklimlendirme Sistemleri', desc: 'Split klima sistemlerinin montajı, bakımı ve arıza tespiti süreçleri.', icon: <Wind /> },
    { title: 'Sistem Bakım & Onarım', desc: 'Sistem operasyonel süreç yönetimi ve detaylı mekanik/periyodik bakımlar.', icon: <Wrench /> },
    { title: 'Enerji & Operatörlük', desc: 'Katı, sıvı, gaz yakıtlı kalorifer ateşçiliği, havuz suyu operatörlüğü ve Güneş Enerjisinden Yararlanma.', icon: <Thermometer /> },
  ];

  const itSkills = [
    { title: 'Donanım & Bilgisayar', desc: 'Temel bilgisayar bileşenleri anlayışı, teknik destek ve araştırma yetkinliği.', icon: <Monitor /> },
    { title: 'Network & İnternet Güvenliği', desc: 'İnternet Güvenliği (ODTÜ Sertifikalı) ve temel ağ mimarisi uygulamaları.', icon: <Network /> },
    { title: 'Yazılım ve İş Araçları', desc: 'Microsoft Excel ile Ön Muhasebe, Web Tasarımı ve verimli Grup Çalışması pratikleri.', icon: <Server /> },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" }
    })
  };

  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="Uzmanlık Alanlarım" title="Yetkinliklerim" />
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* HVAC Column */}
          <div className="bg-gray-900/50 rounded-3xl p-8 border border-gray-800 hover:border-cyan-900/50 transition-colors">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-800">
              <div className="p-4 rounded-xl bg-cyan-950 text-cyan-400">
                <Wind size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">HVAC Yetkinlikleri</h3>
                <p className="text-gray-400">Mekanik & İklimlendirme</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {hvacSkills.map((skill, i) => (
                <motion.div 
                  key={skill.title}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  className="group flex gap-4"
                >
                  <div className="mt-1 flex-shrink-0 text-cyan-500 group-hover:scale-110 transition-transform">
                    {skill.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-200 group-hover:text-cyan-300 transition-colors">{skill.title}</h4>
                    <p className="text-gray-500 mt-1 text-sm leading-relaxed">{skill.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* IT Column */}
          <div className="bg-gray-900/50 rounded-3xl p-8 border border-gray-800 hover:border-blue-900/50 transition-colors">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-800">
              <div className="p-4 rounded-xl bg-blue-950 text-blue-400">
                <Cpu size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Bilişim Yetkinlikleri</h3>
                <p className="text-gray-400">Bilgisayar & Sistem Araştırmaları</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {itSkills.map((skill, i) => (
                <motion.div 
                  key={skill.title}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  className="group flex gap-4"
                >
                  <div className="mt-1 flex-shrink-0 text-blue-500 group-hover:scale-110 transition-transform">
                    {skill.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-200 group-hover:text-blue-300 transition-colors">{skill.title}</h4>
                    <p className="text-gray-500 mt-1 text-sm leading-relaxed">{skill.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const experiences = [
    {
      year: "Ara 2024 - Günümüz",
      role: "Isıtma İklimlendirme Teknisyeni",
      company: "Adana Poyraz İklimlendirme · Kendi İşim",
      desc: "Isıtma, soğutma ve iklimlendirme sistemleri üzerine proje geliştirme, kurulum, bakım onarım faaliyetleri.",
    },
    {
      year: "2025",
      role: "Isıtma İklimlendirme",
      company: "Kıvanç Tekstil · Stajyer",
      desc: "İklimlendirme biriminde saha gözlemleri, grup çalışması ve teknik inceleme görevleri.",
    },
    {
      year: "2024",
      role: "Meydancı",
      company: "Master Family Club · Tam Zamanlı",
      desc: "Otel süreçlerinde müşteri deneyimi ve alan düzenini sağlayan aktif saha çalışmaları.",
    },
    {
      year: "2022",
      role: "Eczane Çalışanı",
      company: "Gülbahçesi Eczanesi · Tam Zamanlı",
      desc: "Danışanlarla iletişim süreçlerini yürütme ve bilgisayar üzerinden bilgi / sipariş girişleri kontrolü.",
    }
  ];

  return (
    <section id="experience" className="py-24 bg-gray-900 border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="Kariyerim" title="Deneyimlerim" />
        
        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:flex items-start gap-8 bg-gray-950 p-8 rounded-2xl border border-gray-800 hover:border-cyan-900/50 transition-all hover:bg-gray-950/80">
                <div className="md:w-1/4 mb-4 md:mb-0 shrink-0">
                  <span className="text-cyan-400 font-mono text-sm tracking-wider font-semibold">{exp.year}</span>
                </div>
                <div className="md:w-3/4">
                  <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                  <p className="text-gray-400 font-medium mt-1 mb-4">{exp.company}</p>
                  <p className="text-gray-500 leading-relaxed text-sm">
                    {exp.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const education = [
    {
      year: "2024 - Devam",
      school: "Çukurova Üniversitesi",
      desc: "Ön Lisans, İklimlendirme ve Soğutma Sistemleri Teknolojisi",
    }
  ];

  const certs = [
    "Microsoft Excel'de Ön Muhasebe (ODTÜ)",
    "İnternette Güvenliğinizi Arttırın (ODTÜ)",
    "Güneş Enerjisinden Yararlanma (ODTÜ)",
    "Refrigeration and Air Conditioning Technician (Cursa)",
    "Fundamentals of HVAC (Cursa)",
    "Getting Started with Microsoft Excel (Coursera)",
    "Commercial HVAC Certification (SkillCat)",
    "HVAC Source Equipment for Cooling II (Schneider Electric)"
  ];

  return (
    <section id="education" className="py-24 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="Akademik & Başarılar" title="Eğitim ve Sertifikalar" />
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 border-b border-gray-800 pb-4">Eğitim Geçmişi</h3>
            <div className="space-y-6">
              {education.map((edu, i) => (
                 <div key={i} className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 border-l-4 border-l-cyan-500">
                    <span className="text-cyan-400 font-mono text-sm tracking-wider font-semibold block mb-2">{edu.year}</span>
                    <h4 className="text-xl font-bold text-white">{edu.school}</h4>
                    <p className="text-gray-400 text-sm mt-1">{edu.desc}</p>
                 </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 border-b border-gray-800 pb-4">Lisans ve Sertifikalar</h3>
            <div className="flex flex-col gap-3">
              {certs.map((cert, i) => (
                <div key={i} className="bg-gray-900/50 p-4 rounded-xl border border-gray-800 flex items-center gap-3">
                   <div className="text-cyan-500"><Wind size={18} /></div>
                   <p className="text-gray-300 font-medium text-sm">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="İletişim" title="Projeleriniz İçin Hemen Görüşelim" />
        
        <div className="grid lg:grid-cols-5 gap-12 bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Contact Info */}
          <div className="lg:col-span-2 bg-gradient-to-br from-cyan-950 to-gray-900 p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Bize Ulaşın</h3>
              <p className="text-cyan-100/70 mb-10">Sorularınız, projeleriniz veya ortak çalışma fırsatları için benimle iletişime geçebilirsiniz.</p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-900/50 rounded-lg text-cyan-400 mt-1">
                    <PhoneCall size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-cyan-200/60 uppercase tracking-wider font-semibold">Telefon</p>
                    <p className="text-white font-medium text-lg mt-1">+90 (5XX) XXX XX XX</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-900/50 rounded-lg text-cyan-400 mt-1">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-cyan-200/60 uppercase tracking-wider font-semibold">E-Posta</p>
                    <p className="text-white font-medium text-lg mt-1">furkan.toprak@example.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-900/50 rounded-lg text-cyan-400 mt-1">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-cyan-200/60 uppercase tracking-wider font-semibold">Konum</p>
                    <p className="text-white font-medium mt-1 leading-relaxed">Adana, Türkiye</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-3 p-10">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-400">Adınız Soyadınız</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                    placeholder="Adınız"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-400">Telefon Numaranız</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                    placeholder="05-- --- -- --"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-400">Mesajınız</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-none"
                  placeholder="Size nasıl yardımcı olabilirim?"
                ></textarea>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium px-6 py-4 rounded-lg transition-colors shadow-lg shadow-cyan-900/30"
              >
                Mesajı Gönder
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-950 py-10 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tighter">
            <span className="text-cyan-400">Furkan</span>
            <span className="text-white">Toprak</span>
          </span>
        </div>
        
        <p className="text-gray-500 text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} Furkan Toprak. Tüm hakları saklıdır.
        </p>
        
        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#" className="hover:text-cyan-400 transition-colors">Gizlilik Politikası</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Hizmet Şartları</a>
        </div>
      </div>
    </footer>
  );
}

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans antialiased selection:bg-cyan-900 selection:text-cyan-100 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
