import { Anchor, Waves, AlertTriangle, FileBarChart, Activity, Shield, Radio, Cpu, Award, Mail, Phone, User, Upload, LineChart, Monitor, Smartphone, BarChart3, FileText, MessageSquare, Camera, Menu, X, Twitter, Linkedin, Youtube, MapPin, Check } from 'lucide-react';
import { useState } from 'react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const analyticsImages = [
    {
      src: '/65732866149b738e0347420a_corrosion_manager.webp',
      alt: 'Corrosion Manager Dashboard'
    },
    {
      src: '/electrolyte-potential-coated-propeller.png',
      alt: 'Electrolyte Potential Coated Propeller Analysis'
    },
    {
      src: '/electrolyte-potential-variation.png',
      alt: 'Electrolyte Potential Variation Graph'
    },
    {
      src: '/plantweb-insight-inline-continuous-corrosion-monitoring-scaled-1.webp',
      alt: 'Inline Continuous Corrosion Monitoring'
    },
    {
      src: '/shaft-and-uncoated-propeller-local-current-density.png',
      alt: 'Shaft and Propeller Current Density Analysis'
    }
  ];
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-slate-900 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/301525878_571994158049537_5811308629808018954_n.png"
              alt="MareTech Logo"
              className="h-12 brightness-0 invert"
            />
          </div>
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex gap-8">
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">About</a>
              <a href="#solutions" className="text-white hover:text-emerald-400 transition font-normal">Solutions</a>
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">Pricing</a>
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">Case Studies</a>
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">Our Partners</a>
              <a href="#" className="text-white hover:text-emerald-400 transition font-normal">Support</a>
              <a href="#contact" className="text-white hover:text-emerald-400 transition font-normal">Contact</a>
            </nav>
            <a
              href="#contact"
              className="hidden md:block bg-white hover:bg-gray-100 text-slate-900 px-6 py-2.5 rounded-lg transition font-medium"
            >
              Get In Touch
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white hover:text-emerald-400 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <nav className="flex flex-col px-6 py-4 space-y-4">
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">About</a>
              <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Solutions</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Pricing</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Case Studies</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Our Partners</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Support</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-emerald-400 transition font-normal">Contact</a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-white hover:bg-gray-100 text-slate-900 px-6 py-2.5 rounded-lg transition font-medium text-center"
              >
                Get In Touch
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 min-h-[600px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/2adc77_a2decc375d054039a8ed7285c681875b~mv2_d_1734_1500_s_2.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-900/80"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <p className="text-3xl md:text-4xl text-white mb-8 font-bold">
            Protecting Marine Assets Before Damage Occurs
          </p>
          <div className="flex items-center justify-center gap-6 text-2xl md:text-3xl text-emerald-300 font-semibold">
            <span>Predict.</span>
            <span>Prevent.</span>
            <span>Protect.</span>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                The Problem
              </h2>
              <p className="text-xl text-slate-600 mb-6">
                Corrosion silently progresses in marinas, and without timely intervention, it leads to costly consequences.
              </p>
              <p className="text-xl text-slate-600 mb-6">
                Many marinas struggle to predict corrosion risk in advance, resulting in sudden and expensive maintenance costs.
              </p>
              <p className="text-xl text-slate-600">
                Maretech provides services to reduce material waste, extend asset life, lower corrosion-related renewals, improve operational efficiency, and support sustainability reporting.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/foto-4.jpeg"
                  alt="Marina pier infrastructure showing potential corrosion areas"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Introduction */}
      <section className="py-20 px-6 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Our Solutions
          </h2>
          <p className="text-2xl text-slate-600 max-w-3xl mx-auto">
            MareTech is a Marine Health Intelligence company offering three distinct solutions for marinas, yacht harbors, fish farms, and individual yachts.
          </p>
        </div>

        {/* Three Solutions */}
        <div id="solutions" className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {/* MareTech 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <FileBarChart className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-3">Maretech Uno</h3>
            <div className="mb-6">
              <p className="text-emerald-700 font-semibold text-xl mb-1">Baseline Risk Intelligence:</p>
              <p className="text-slate-600 italic text-lg">Understand the current health of your marina.</p>
            </div>
            <p className="text-slate-600 mb-6 text-lg">
              A hardware-free software solution that uses existing manual data to reveal corrosion risk and other environmental risks in a clear, digital format.
            </p>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Key Features:</h4>
            <ul className="space-y-2 text-slate-600 mb-6 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Marina Health Score</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Pier-based corrosion risk mapping</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Delay cost estimation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Monthly PDF reports and alarm system</span>
              </li>
            </ul>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Benefits:</h4>
            <ul className="space-y-2 text-slate-600 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Preventive maintenance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Cost savings</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span className="font-bold text-emerald-700">No integration - no additional hardware</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Regulatory compliance</span>
              </li>
            </ul>
          </div>

          {/* MareTech 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition border-2 border-emerald-700">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Activity className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-3">Maretech Duo</h3>
            <div className="mb-6">
              <p className="text-emerald-700 font-semibold text-xl mb-1">Continuous Risk Monitoring:</p>
              <p className="text-slate-600 italic text-lg">Track how corrosion risk evolves over time.</p>
            </div>
            <p className="text-slate-600 mb-6 text-lg">
              Monitors corrosion risk in your marina in real-time and continuously through automatic sensor integrations. Your marina is now safer with automatic corrosion monitoring and decision support.
            </p>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Technology Integration:</h4>
            <ul className="space-y-2 text-slate-600 mb-6 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Automatic corrosion sensors (e.g., NexSens, Emerson probes)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Water quality and conductivity monitoring devices</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Weather and sea condition API integration</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Seamless integration with existing IoT platforms (AWS IoT, Azure IoT)</span>
              </li>
            </ul>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Benefits:</h4>
            <ul className="space-y-2 text-slate-600 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Real-time monitoring</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Less manual work</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Remote access via mobile or web</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Predictive maintenance</span>
              </li>
            </ul>
          </div>

          {/* MareTech 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Cpu className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-3">Maretech Trio</h3>
            <div className="mb-6">
              <p className="text-emerald-700 font-semibold text-xl mb-1">Predictive Asset Protection:</p>
              <p className="text-slate-600 italic text-lg">Anticipate where and when costs will occur.</p>
            </div>
            <p className="text-slate-600 mb-6 text-lg">
              Fully integrated corrosion and environmental monitoring with MareTech's proprietary silver electrode sensor sets. A measurement-based solution under our complete control from start to finish.
            </p>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Hardware Details:</h4>
            <ul className="space-y-2 text-slate-600 mb-6 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Proprietary silver electrode technology with high conductivity and stability</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Long-lasting and low maintenance in seawater</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>All-in-one sensor sets for corrosion, water quality, and environmental data</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">•</span>
                <span>Wireless data transmission and easy installation</span>
              </li>
            </ul>

            <h4 className="font-semibold text-slate-800 mb-3 text-lg">Benefits:</h4>
            <ul className="space-y-2 text-slate-600 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Full control - end-to-end integrated solution</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Cost optimization in the long term</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Brand trust with consistent and reliable service</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-700 mt-1">✓</span>
                <span>Higher accuracy with lower margin of error</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Corrosion Risk Analytics Dashboard Grid */}
        <div className="max-w-7xl mx-auto mt-20 px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-12 text-center">
            Corrosion Risk Analytics Dashboard
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {analyticsImages.map((image, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* AI Live Data Analysis */}
        <div className="max-w-7xl mx-auto mt-20 px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
            AI Live Data Analysis
          </h2>
          <p className="text-2xl text-slate-600 text-center mb-12 max-w-3xl mx-auto">
            Real-time AI-powered analysis transforms complex sensor data into actionable insights, enabling predictive maintenance and instant corrosion risk assessment
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img
                src="/65464565 copy.jpg"
                alt="AI Live Data Analysis Dashboard"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img
                src="/dpr_service_pic copy copy copy copy.jpg"
                alt="AI Processing Real-Time Data"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img
                src="/quick_compare_function copy.png"
                alt="Quick Compare Function with AI Analysis"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-slate-800 mb-16 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <Upload className="w-20 h-20 text-emerald-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4 uppercase tracking-wide">Data Collection</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Collects data from existing sources (CP logs, environmental reports)
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <LineChart className="w-20 h-20 text-emerald-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4 uppercase tracking-wide">Analysis</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Analyzes data to create corrosion risk scores and maintenance priority lists
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <Monitor className="w-20 h-20 text-emerald-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-emerald-700 mb-4 uppercase tracking-wide">Results</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Presents results through an intuitive dashboard and comprehensive reports
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MareTech Intelligence App */}
      <section className="py-20 px-6 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-4">MareTech Intelligence App</h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto mb-12">
              Mobile App compatible with three phases Maretech Uno, Duo, Trio
            </p>

            {/* App Screenshots */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
              <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
                <img
                  src="/ccccc.png"
                  alt="MareTech App - AI Powered Fouling Detection"
                  className="w-full h-auto"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
                <img
                  src="/bbbb.png"
                  alt="MareTech App - AI Powered Corrosion Detection"
                  className="w-full h-auto"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
                <img
                  src="/app_screen_01.png"
                  alt="MareTech App - High Corrosion Risk Alert"
                  className="w-full h-auto"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
                <img
                  src="/aaaa.png"
                  alt="MareTech App - Temperature History"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* AI Detection */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Camera className="w-6 h-6 text-emerald-700" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">AI Powered Detection</h3>
              </div>
              <p className="text-slate-600 text-lg">
                AI analyzes photos to identify corrosion automatically
              </p>
            </div>

            {/* Dashboard */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-emerald-700" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Dashboard</h3>
              </div>
              <p className="text-slate-600 text-lg">
                Real-time health scores, risk levels, and instant alerts
              </p>
            </div>

            {/* Reports */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <FileText className="w-6 h-6 text-slate-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Reports</h3>
              </div>
              <p className="text-slate-600 text-lg">
                Monthly PDF reports with detailed analytics and recommendations
              </p>
            </div>

            {/* Live Help Chat */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-emerald-700" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Live Help Chat</h3>
              </div>
              <p className="text-slate-600 text-lg">
                Instant support from corrosion experts and technical assistance
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl shadow-lg px-8 py-4">
              <Award className="w-8 h-8 text-emerald-700" />
              <p className="text-xl font-semibold text-slate-800">
                Compatible with Maretech Uno, Duo, and Trio solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Marine Health Platform & App Benefits */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Hero Image */}
          <div className="rounded-3xl overflow-hidden shadow-2xl mb-16">
            <img
              src="/bd27345af4c5e78674a63ca1978e0c09_l.jpg"
              alt="Marina aerial view"
              className="w-full h-auto"
            />
          </div>

          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              Marine Health Platform & App Benefits
            </h2>
          </div>

          {/* Main Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Uses AI-driven analysis and data modeling to assess corrosion risk across marinas and marina infrastructure (piers, metal structures, connection points, exposed surfaces)
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Tracks corrosion and surface degradation trends using a combination of photos, environmental data, and manual field observations
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Generates pier-based risk maps to identify areas where corrosion is accelerating
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Provides time-based comparisons to understand whether corrosion risk is increasing, stabilizing, or improving
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Estimates the potential financial impact of delayed maintenance, enabling data-driven decision-making
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-6 border border-emerald-100">
              <p className="text-slate-700 leading-relaxed text-lg">
                <span className="text-emerald-600 font-bold">🔹</span> Delivers a clear Marina Health Score, giving management a single, easy-to-understand overview of asset condition
              </p>
            </div>
          </div>

          {/* Advanced Dashboard & Analytics */}
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-10 mb-12 shadow-lg">
            <h3 className="text-4xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-emerald-700" />
              Advanced Dashboard & Analytics
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Current Risk Overview</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Temperature</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Humidity / Moisture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Salinity / Conductivity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Overall corrosion risk level (Low / Medium / High)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 History & Trend Analysis</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Daily, monthly, and seasonal trend graphs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Comparison of historical risk levels</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Early identification of abnormal deterioration patterns</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Pier-Based Visualization</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Pier-level segmentation (Pier A, B, C, etc.)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Localized corrosion risk intensity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Prioritized maintenance zones</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* AI-Assisted Analysis */}
          <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl p-10 text-white mb-12 shadow-xl">
            <h3 className="text-4xl font-bold mb-8 flex items-center gap-3">
              <Cpu className="w-8 h-8" />
              AI-Assisted Analysis & Decision Support
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-2xl font-bold mb-4">🔹 Corrosion Risk Classification</h4>
                <p className="text-emerald-50 leading-relaxed text-lg">
                  Automatically classifies corrosion risk based on surface condition, environmental exposure, and historical patterns.
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-4">🔹 Trend-Based Early Warning</h4>
                <p className="text-emerald-50 leading-relaxed text-lg">
                  Detects accelerating degradation even before visible damage becomes critical.
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-4">🔹 Action Recommendations</h4>
                <ul className="space-y-2 text-emerald-50 text-lg">
                  <li>"Monitoring recommended"</li>
                  <li>"Maintenance should be scheduled"</li>
                  <li>"Delayed action may lead to increased cost"</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Reporting & Communication */}
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-10 mb-12 shadow-lg">
            <h3 className="text-4xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <FileText className="w-8 h-8 text-emerald-700" />
              Reporting & Communication
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Automated Monthly PDF Reports</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Designed for marina management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Suitable for municipalities, auditors, and insurance stakeholders</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Executive Summary View</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Non-technical, decision-focused insights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Clear explanation of risks and priorities</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Automated Email Notifications</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Alerts when risk levels change</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Notifications when critical thresholds are exceeded</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Offline Field Operation (Phase 1 / Pilot)</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>On-site data and photo capture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Manual notes and observations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Data synchronization once online</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Additional Capabilities */}
          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-10 shadow-lg border-2 border-emerald-200">
            <h3 className="text-4xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <Award className="w-8 h-8 text-emerald-700" />
              Additional Capabilities
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Marina Benchmarking</h4>
                <p className="text-slate-700 italic text-lg">
                  "How does my marina's corrosion risk compare to similar marinas?"
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Maintenance Decision Log</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Record executed interventions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Measure risk reduction after maintenance actions</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Growing Corrosion Intelligence Library</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Each new marina strengthens the reference dataset</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Deeper correlations between material, environment, and time</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-emerald-700 mb-4">🔹 Insurance & Investment-Ready Outputs (Future Phases)</h4>
                <ul className="space-y-2 text-slate-700 text-lg">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Risk reduction summaries</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>Long-term infrastructure protection indicators</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 px-6 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              Pricing Plans
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* MareTech UNO */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition border border-slate-200">
              <h3 className="text-3xl font-bold text-slate-800 mb-2">MareTech UNO</h3>
              <p className="text-emerald-700 font-semibold mb-4 text-xl">Baseline Risk Intelligence</p>

              <div className="mb-6">
                <p className="text-base text-slate-600 font-medium mb-4">Best for: Small to mid-size marinas starting with corrosion risk visibility</p>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-800 mb-3 text-lg">What's included:</h4>
                <ul className="space-y-2 text-slate-600 text-base">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>MareTech Intelligence App (included)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Baseline marina health assessment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Pier-based corrosion risk mapping</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Manual data input & field observations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Monthly executive summary report</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Phase 1 pilot onboarding & guidance</span>
                  </li>
                </ul>
              </div>

              <div className="mb-6 pt-6 border-t border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-2">Pricing:</h4>
                <p className="text-3xl font-bold text-slate-800 mb-2">$1,500<span className="text-lg font-normal text-slate-600">/month</span></p>
                <p className="text-sm text-slate-600">Scales based on marina size and number of piers</p>
              </div>

              <a
                href="#contact"
                className="block w-full bg-emerald-700 hover:bg-emerald-800 text-white text-center font-semibold py-3 rounded-lg transition"
              >
                Free Demo (Phase 1 Pilot)
              </a>

              <p className="text-xs text-slate-500 text-center mt-4">Ideal for initial pilots and first-time deployments.</p>
            </div>

            {/* MareTech DUO */}
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition border-2 border-emerald-700 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>

              <h3 className="text-3xl font-bold text-slate-800 mb-2 mt-2">MareTech DUO</h3>
              <p className="text-emerald-700 font-semibold mb-4 text-xl">Continuous Risk Monitoring</p>

              <div className="mb-6">
                <p className="text-base text-slate-600 font-medium mb-4">Best for: Growing marinas requiring ongoing risk visibility</p>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-800 mb-3 text-lg">What's included:</h4>
                <ul className="space-y-2 text-slate-600 text-base">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Everything in UNO</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>MareTech Intelligence App (included)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Continuous risk trend monitoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Hybrid data ingestion (manual + available sensors)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Automated alerts & threshold notifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Advanced reporting & historical comparisons</span>
                  </li>
                </ul>
              </div>

              <div className="mb-6 pt-6 border-t border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-2">Pricing:</h4>
                <p className="text-3xl font-bold text-slate-800 mb-2">Let's talk</p>
                <p className="text-sm text-slate-600">Customized based on marina scale and monitoring scope</p>
              </div>

              <a
                href="#contact"
                className="block w-full bg-emerald-700 hover:bg-emerald-800 text-white text-center font-semibold py-3 rounded-lg transition"
              >
                Free Demo (Phase 2)
              </a>
            </div>

            {/* MareTech TRIO */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition border border-slate-200">
              <h3 className="text-3xl font-bold text-slate-800 mb-2">MareTech TRIO</h3>
              <p className="text-emerald-700 font-semibold mb-4 text-xl">Predictive Asset Protection</p>

              <div className="mb-6">
                <p className="text-base text-slate-600 font-medium mb-4">Best for: Large marinas, yacht harbors, and asset-intensive operations</p>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-800 mb-3 text-lg">What's included:</h4>
                <ul className="space-y-2 text-slate-600 text-base">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Everything in DUO</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>MareTech Intelligence App (included)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Predictive maintenance insights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Long-term asset protection modeling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Marina benchmarking & risk forecasting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Executive-level decision dashboards</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Dedicated onboarding & support</span>
                  </li>
                </ul>
              </div>

              <div className="mb-6 pt-6 border-t border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-2">Pricing:</h4>
                <p className="text-3xl font-bold text-slate-800 mb-2">Let's talk</p>
                <p className="text-sm text-slate-600">Tailored enterprise pricing</p>
              </div>

              <a
                href="#contact"
                className="block w-full bg-emerald-700 hover:bg-emerald-800 text-white text-center font-semibold py-3 rounded-lg transition"
              >
                Free Demo (Phase 3)
              </a>
            </div>
          </div>

          {/* Important Pricing Note */}
          <div className="bg-slate-50 rounded-xl p-6 mb-8 border border-slate-200">
            <p className="text-base text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-800 text-lg">Important:</span> All plans include access to the MareTech Intelligence App.
              UNO pricing scales based on marina size after the initial pilot phase.
              DUO and TRIO plans are customized based on operational scope and data integration needs.
            </p>
          </div>

          {/* Micro CTA */}
          <div className="text-center bg-white rounded-2xl shadow-lg p-8 border border-emerald-100">
            <p className="text-xl text-slate-700 mb-4">
              Not sure which plan fits your marina?
            </p>
            <a
              href="#contact"
              className="inline-block bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-8 py-3 rounded-lg transition"
            >
              Join our pilot program and start with a free demo
            </a>
          </div>
        </div>
      </section>

      {/* Standards & Industry References */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-4">
              Standards & Industry References
            </h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto">
              Our solutions align with internationally recognized standards and best practices in marine corrosion management
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl shadow-xl p-12 border border-slate-200">
            <img
              src="/basliksiz-1.png"
              alt="Industry Standards and References - World Corrosion Organization, RYA, ABYC, IMCA, TYF"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-b from-emerald-50 to-emerald-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold text-slate-800 mb-4">Get in Touch</h2>
            <p className="text-2xl text-slate-600">Join our pilot program and experience MareTech Intelligence</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2 gap-0">
            {/* Image Column */}
            <div className="hidden md:block bg-slate-50">
              <img
                src="/osmosis-treatment-service-mallorca-analysis.png"
                alt="Marina with luxury yachts"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Form Column */}
            <div className="p-8 md:p-10">
              <form className="space-y-5">
              <div>
                <label className="block text-base font-medium text-slate-700 mb-2">
                  Your Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-transparent outline-none"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-base font-medium text-slate-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-transparent outline-none"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-base font-medium text-slate-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="tel"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-transparent outline-none"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-base font-medium text-slate-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-transparent outline-none resize-none"
                  placeholder="Please share key details about your marina."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-900 text-white font-semibold py-4 rounded-lg hover:bg-emerald-800 transition"
              >
                Submit Inquiry
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2 text-lg">
                    <Shield className="w-5 h-5 text-emerald-700" />
                    Pilot Program
                  </h3>
                  <p className="text-slate-600 text-base">
                    Apply for our pilot program and gain exclusive access to a 2-week complimentary trial.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-emerald-700" />
                    <div>
                      <p className="text-sm text-slate-500">For demo inquiries</p>
                      <a href="mailto:demo@maretech.co" className="text-emerald-700 hover:text-emerald-800 font-medium text-base">
                        demo@maretech.co
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-emerald-700" />
                    <div>
                      <p className="text-sm text-slate-500">Sales team</p>
                      <a href="mailto:sales@maretech.co" className="text-emerald-700 hover:text-emerald-800 font-medium text-base">
                        sales@maretech.co
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Footer Logo */}
          <div className="flex items-center justify-center mb-12">
            <img
              src="/301525878_571994158049537_5811308629808018954_n.png"
              alt="MareTech Logo"
              className="h-14 brightness-0 invert"
            />
          </div>

          {/* Footer Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Column 1: Quick Links */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
              <ul className="space-y-3 text-base">
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">About</a>
                </li>
                <li>
                  <a href="#solutions" className="text-slate-400 hover:text-emerald-400 transition">Solutions</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Pricing</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Our Partners</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Support</a>
                </li>
                <li>
                  <a href="#contact" className="text-slate-400 hover:text-emerald-400 transition">Contact</a>
                </li>
              </ul>
              {/* Social Icons */}
              <div className="flex items-center gap-4 mt-6">
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition" aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition" aria-label="YouTube">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Column 2: Resources */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Resources</h3>
              <ul className="space-y-3 text-base">
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Case Studies</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Rights & Permissions</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Privacy Policy</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Terms of Service</a>
                </li>
                <li>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition">Cookie Policy</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Empty column for spacing */}
            <div className="hidden lg:block"></div>

            {/* Column 4: Contact Us */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
              <div className="space-y-4 text-slate-400">
                <div>
                  <p className="font-semibold text-white mb-2 text-lg">Maretech Office</p>
                  <p className="text-base leading-relaxed flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span>Balmumcu, Barbaros Blv. İba Blokları No:2 32-2, 34349 Beşiktaş/İstanbul</span>
                  </p>
                </div>
                <div className="text-base">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>(0212) 258 90 01</span>
                  </p>
                  <p className="mt-1 text-slate-500">V.N: 2710369691</p>
                </div>
                <div className="text-base space-y-2">
                  <div>
                    <p className="text-slate-500 text-xs">Demo Inquiries:</p>
                    <a href="mailto:demo@maretech.co" className="text-emerald-400 hover:text-emerald-300 transition flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      demo@maretech.co
                    </a>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Survey Team:</p>
                    <a href="mailto:surveys@maretech.co" className="text-emerald-400 hover:text-emerald-300 transition flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      surveys@maretech.co
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-sm">© 2025 Maretech. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
