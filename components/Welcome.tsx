import React, { useState } from 'react';
import { 
    ApexBankLogo, 
    GlobeAltIcon, 
    LightBulbIcon, 
    ScaleIcon, 
    ShieldCheckIcon,
    LicensedPartnerIcon,
    DataEncryptionIcon,
    ComplianceIcon,
    FundsProtectedIcon,
    PlaidLogoIcon,
    FdicInsuredIcon,
    PciDssIcon,
    Soc2Icon,
    LightningBoltIcon,
    TrendingUpIcon,
    ServerIcon,
    XSocialIcon,
    LinkedInIcon,
    InstagramIcon,
    ArrowRightIcon
} from './Icons';
import { LoginModal } from './LoginModal';
import { AccountCreationModal } from './AccountCreationModal';

interface WelcomeProps {
  onLogin: (isNewAccount?: boolean) => void;
}

// A highly compressed and simplified world map SVG, URL-encoded for use in a data URI.
const worldMapSvg = "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2000 1000' fill='%2338bdf8'%3e%3cpath d='M1000 0C448.6 0 0 223.9 0 500s448.6 500 1000 500 1000-223.9 1000-500S1551.4 0 1000 0zM952.5 5.1c23.2 1.3 43.5 2.5 61.2 3.6 112.5 7.4 213.6 20.3 298.5 37.8-13.8-3.4-27.9-6.9-42.3-10.4-110.8-27.3-228.8-43.1-352.3-46.7-12.8-.4-25.6-.6-38.4-.8-8.2-.1-16.4-.2-24.6-.3-32.9-.4-65.8-.8-98.7-1.2-12.8-.2-25.6-.3-38.4-.5-9.6-.1-19.2-.3-28.8-.4-20.9-.2-41.8-.4-62.7-.6-12-.1-23.9-.2-35.9-.3-14.9-.1-29.8-.2-44.7-.3-17.6-.1-35.2-.2-52.8-.3-16.8-.1-33.6-.1-50.4-.2-22.1-.1-44.2-.2-66.3-.3-3.6 0-7.2-.1-10.8-.1-10.8-.1-21.6-.2-32.4-.3-12.9-.1-25.8-.2-38.7-.3-21.4-.1-42.8-.3-64.2-.4-4.5 0-9-.1-13.5-.1-10.8-.1-21.6-.2-32.4-.3-12.9-.1-25.8-.2-38.7-.3-21.4-.1-42.8-.3-64.2-.4-4.5 0-9-.1-13.5-.1-10.8-.1-21.6-.2-32.4-.3-12.9-.1-25.8-.2-38.7-.3-12.8-.1-25.7-.1-38.5-.2-20.9-.1-41.8-.2-62.7-.3s-41.8-.2-62.7-.3c-15.6-.1-31.2-.1-46.8-.2-10.4 0-20.8-.1-31.2-.1-21.6 0-43.2-.1-64.8-.1-12 0-24-.1-36-.1-18 0-36-.1-54-.1-28.8-.1-57.6-.2-86.4-.3-13.8 0-27.6-.1-41.4-.1-3.6 0-7.2 0-10.8-.1-10.8-.1-21.6-.1-32.4-.2-12.9-.1-25.8-.1-38.7-.2-21.4-.1-42.8-.1-64.2-.2-4.5 0-9 0-13.5-.1-10.8 0-21.6-.1-32.4-.1-12.9 0-25.8-.1-38.7-.1-12.8 0-25.7-.1-38.5-.1-1.3 0-2.6 0-3.9 0-3.9 1.4-7.8 2.8-11.6 4.2-12.8 4.7-25.5 9.7-37.9 15-9.2 4-18.3 8.1-27.2 12.4-7.4 3.6-14.7 7.3-21.9 11.2-1.8 1-3.6 1.9-5.4 2.9-8.4 4.6-16.7 9.4-24.8 14.3-15.2 9.2-30.1 18.8-44.4 28.7-11.2 7.7-22.2 15.7-32.8 24-1.1.8-2.2 1.7-3.3 2.5-12.6 9.8-24.8 19.9-36.6 30.3-11.1 9.7-21.9 19.6-32.2 29.9-9.1 8.9-17.9 18-26.3 27.3-11.4 12.6-22.3 25.5-32.6 38.8-8.8 11.3-17.2 22.8-25.1 34.6-9.1 13.5-17.7 27.3-25.8 41.3-3.6 6.2-7.1 12.5-10.5 18.8-9.4 17.5-18.1 35.3-26.1 53.4-6.3 14.4-12.2 29-17.5 43.8-9.6 26.6-18.2 53.6-25.7 80.9-1.9 6.8-3.7 13.6-5.5 20.5-5.6 21.6-10.6 43.3-14.9 65.3-5.2 26.2-9.6 52.6-13.2 79.1-.9 6.5-1.8 13-2.7 19.5-3.6 26.5-6.4 53.1-8.3 79.8-.5 6.7-1 13.4-1.4 20.1-2 26.8-3 53.7-2.9 80.6.1 20.5.9 41.1 2.5 61.6.4 5.1.8 10.2 1.3 15.3 1.9 20.4 4.6 40.7 8.1 60.9 3.5 20.1 7.8 40.1 12.9 59.8 5.1 19.7 10.9 39.2 27.2 55.4 2.9 2.9 5.8 5.7 8.8 8.5 22.4 20.6 48.7 38.3 77.8 52.4 20.8 10.1 42.6 19 65.2 26.3 20.1 6.5 40.7 12 61.8 16.3 22.3 4.5 45 8 68 10.2 25.4 2.4 51 3.6 76.7 3.6 2.3 0 4.6-.1 6.9-.1 128.8-1.1 254.3-11.1 371.7-28.7 11.1-1.6 22.1-3.3 33.1-5 120.3-18.5 233-46.8 333.3-83.1 82.5-29.9 159.2-67.4 227.3-111.4 44.5-28.7 86.6-61.4 125.4-97.4 26-24.1 49.8-50.4 70.9-78.6 18.7-25 35.6-51.6 49.9-79.6 10.5-20.5 20-41.8 28.3-63.7 6.1-16 11.6-32.3 16.5-49 8-27 14.8-54.5 20.2-82.4 4-20.9 7.3-41.9 9.8-63.1 2.3-18.7 3.8-37.5 4.5-56.3.6-17.1.5-34.3-.4-51.4-.8-15.6-2.4-31.2-4.7-46.7-1.7-11.2-3.8-22.3-6.4-33.4-3.3-14.1-7.2-28.1-11.8-41.9-4.8-14.4-10.2-28.6-16.3-42.5-6.5-14.8-13.6-29.3-21.4-43.4-7.4-13.4-15.4-26.5-24-39.2-11.8-17.4-24.4-34.2-37.8-50.4-13.5-16.4-27.7-32.2-42.6-47.3-14.3-14.4-29.2-28.1-44.6-41-11.9-10-24.1-19.6-36.6-28.8-14.2-10.5-28.7-20.5-43.5-30-10.5-6.8-21.1-13.3-31.9-19.4-11.2-6.4-22.5-12.4-33.9-18-10-4.9-20.1-9.6-30.2-14-11.6-5-23.2-9.8-34.9-14.3-9.1-3.5-18.2-6.8-27.4-9.9-12.6-4.2-25.2-8.2-37.9-11.9-11.9-3.4-23.8-6.7-35.8-9.7-14.3-3.6-28.6-6.9-43-10-14-3-28-5.8-42-8.4-12.6-2.4-25.2-4.6-37.8-6.6-14-2.2-28-4.3-42-6.1-12.6-1.7-25.2-3.2-37.8-4.6-11.9-1.3-23.8-2.5-35.7-3.6-14.8-1.4-29.6-2.6-44.4-3.7-13.5-1-27-1.9-40.5-2.6-15.6-.8-31.2-1.5-46.8-2-12.8-.4-25.6-.7-38.4-1-12-.3-24-.5-36-.7-12-.2-24-.3-36-.4-12-.1-24-.2-36-.3-12-.1-24-.1-36-.2-12-.1-24-.1-36-.2-12 0-24 0-36-.1s-24 0-36 .1c-12 .1-24 .1-36 .2-12 .1-24 .1-36 .2-12 .1-24 .1-36 .2s-24 .1-36 .2c-12 .1-24 .1-36 .2-12 0-24 .1-36 .1-12 0-24 0-36 0-12 0-24 0-36-.1-12 0-24 0-36-.1-12-.1-24-.1-36-.2-12-.1-24-.1-36-.2s-24-.1-36-.2c-12-.1-24-.1-36-.2-12-.1-24-.1-36-.1-12 0-24 0-36 0-12 0-24-.1-36-.1-12-.1-24-.1-36-.2-12-.1-24-.2-36-.2s-24-.1-36-.2c-12-.1-24-.1-36-.2-12 0-24 0-36 0-12 0-24 .1-36 .1-12 0-24 .1-36 .1-12 .1-24 .1-36 .2s-24 .1-36 .2c-12 .1-24 .1-36 .2-12 0-24 0-36 0-12 0-24-.1-36-.1-12 0-24 0-36-.1-12-.1-24-.1-36-.2-12-.1-24-.2-36-.2s-24-.1-36-.2c-12-.1-24-.1-36-.2-12 0-24 0-36 0z'/%3e%3c/svg%3e";

const HeroSection: React.FC<{ onLoginClick: () => void; }> = ({ onLoginClick }) => {
    const Globe = () => (
        <div style={{ perspective: '1200px' }} className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d', animation: 'globe-spin 40s linear infinite' }}>
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-900/50 to-sky-500/10 backdrop-blur-sm border border-sky-400/20"></div>
                <div
                    className="absolute inset-0 rounded-full opacity-40"
                    style={{
                        backgroundImage: `url('${worldMapSvg}')`,
                        backgroundSize: '200% auto',
                        backgroundRepeat: 'repeat-x',
                        animation: 'map-scroll 40s linear infinite reverse',
                    }}
                ></div>
                <div className="absolute inset-[-20px] rounded-full border border-sky-400/30" style={{ transformStyle: 'preserve-3d', animation: 'orbit 15s linear infinite' }}></div>
                <div className="absolute inset-[-40px] rounded-full border border-sky-400/20" style={{ transformStyle: 'preserve-3d', animation: 'orbit 25s linear infinite reverse' }}></div>
                <div className="absolute inset-[-60px] rounded-full border border-sky-400/10" style={{ transformStyle: 'preserve-3d', animation: 'orbit 35s linear infinite' }}></div>
            </div>
        </div>
    );

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden animate-background-pan text-white">
            <div className="absolute inset-0 bg-slate-900/50"></div>
            <div className="relative z-10 text-center px-4">
                <div className="mb-8 flex justify-center">
                    <Globe />
                </div>
                <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight animate-text-focus-in" style={{ textShadow: '0 2px 10px rgba(0, 82, 255, 0.5)' }}>
                    Banking Beyond Borders
                </h1>
                <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto animate-text-focus-in" style={{ animationDelay: '500ms' }}>
                    ApexBank leverages cutting-edge technology to provide secure, instantaneous global transactions.
                </p>
                <button
                    onClick={onLoginClick}
                    className="mt-10 inline-flex items-center space-x-3 px-8 py-4 text-lg font-bold bg-primary rounded-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 transition-all hover:scale-105 animate-text-focus-in"
                    style={{ animationDelay: '1000ms' }}
                >
                    <span>Enter Secure Portal</span>
                    <ArrowRightIcon className="w-6 h-6" />
                </button>
            </div>
        </section>
    );
};


const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-slate-200 p-6 rounded-2xl shadow-digital group-hover:-translate-y-1 group-hover:shadow-xl transition-all duration-300 group">
    <div className="flex items-center justify-center w-12 h-12 bg-slate-200 rounded-full mb-4 shadow-digital group-hover:shadow-digital-inset">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600 text-sm">{children}</p>
  </div>
);

export const Welcome: React.FC<WelcomeProps> = ({ onLogin }) => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCreateAccountModalOpen, setIsCreateAccountModalOpen] = useState(false);
  
  const handleOpenCreateAccount = () => {
    setIsLoginModalOpen(false);
    setIsCreateAccountModalOpen(true);
  };
  
  const handleCreateAccountSuccess = () => {
    setIsCreateAccountModalOpen(false);
    onLogin(true);
  };

  return (
    <>
      <div className="bg-slate-900">
        <header className="fixed top-0 left-0 right-0 z-40 bg-slate-900/50 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-2">
                <ApexBankLogo />
                <h1 className="text-2xl font-bold text-white">ApexBank</h1>
              </div>
              <div className="flex items-center space-x-3">
                 <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="px-5 py-2 text-sm font-medium text-white bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsCreateAccountModalOpen(true)}
                  className="px-5 py-2 text-sm font-medium text-white bg-primary rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  Create Account
                </button>
              </div>
            </div>
          </div>
        </header>

        <main>
          <HeroSection onLoginClick={() => setIsLoginModalOpen(true)} />
          
          <div className="bg-slate-200">
            <section className="py-20 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-800">Why Professionals Choose ApexBank</h2>
                        <p className="mt-3 text-slate-600">Everything you need to manage international payments with confidence.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard icon={<GlobeAltIcon className="w-6 h-6 text-primary"/>} title="Seamless Global Transfers">
                            Move money to over 5 supported countries effortlessly. Our network is built for speed and reliability.
                        </FeatureCard>
                        <FeatureCard icon={<ScaleIcon className="w-6 h-6 text-primary"/>} title="Transparent Pricing">
                            No hidden fees. Ever. See a clear, all-inclusive fee and a guaranteed exchange rate before you send.
                        </FeatureCard>
                        <FeatureCard icon={<ShieldCheckIcon className="w-6 h-6 text-primary"/>} title="Bank-Grade Security">
                            Your funds are protected with industry-leading security protocols and through our regulated partners.
                        </FeatureCard>
                        <FeatureCard icon={<LightBulbIcon className="w-6 h-6 text-primary"/>} title="Real Simulation UI">
                            Visually track your transfer's journey from start to finish. Know where your money is every step of the way.
                        </FeatureCard>
                    </div>
                </div>
            </section>

            <section className="bg-slate-200 py-20 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/3 text-center">
                        <div className="p-2 inline-block rounded-full shadow-digital">
                            <img src={`https://i.pravatar.cc/150?u=ceo`} alt="Eleanor Vance, CEO of ApexBank" className="w-40 h-40 rounded-full" />
                        </div>
                    </div>
                    <div className="md:w-2/3">
                        <blockquote className="text-xl text-slate-800 italic relative">
                            <svg className="w-16 h-16 text-slate-300 absolute -top-4 -left-6" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                                <path d="M9.333 8h-4.667v-4h4.667v4zM27.333 8h-4.667v-4h4.667v4zM22.667 12v12h9.333v-12h-9.333zM4.667 12v12h9.333v-12h-9.333z"></path>
                            </svg>
                            <p className="relative">"We founded ApexBank in 2024 with a simple mission: to eliminate the friction and frustration of international finance for professionals and businesses worldwide. We believe your money should move as freely and efficiently as you do."</p>
                        </blockquote>
                        <p className="mt-6 font-semibold text-slate-900">Eleanor Vance</p>
                        <p className="text-slate-600">CEO & Founder, ApexBank</p>
                    </div>
                </div>
            </section>
            
            <section className="py-20 lg:py-24 bg-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-800">Security You Can Bank On</h2>
                    <p className="mt-3 text-slate-600 max-w-3xl mx-auto">We are committed to the highest standards of security and compliance, partnering with licensed institutions to ensure your money is always safe.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    <div className="flex flex-col items-center"><div className="flex items-center justify-center w-16 h-16 bg-slate-200 rounded-full shadow-digital mb-4"><LicensedPartnerIcon className="w-8 h-8 text-primary"/></div><h3 className="font-semibold text-slate-800">Licensed & Regulated</h3><p className="text-sm text-slate-600 mt-1">Services are provided by licensed financial partners in each jurisdiction.</p></div>
                    <div className="flex flex-col items-center"><div className="flex items-center justify-center w-16 h-16 bg-slate-200 rounded-full shadow-digital mb-4"><DataEncryptionIcon className="w-8 h-8 text-primary"/></div><h3 className="font-semibold text-slate-800">End-to-End Encryption</h3><p className="text-sm text-slate-600 mt-1">Your data and transactions are secured with AES-256 encryption.</p></div>
                    <div className="flex flex-col items-center"><div className="flex items-center justify-center w-16 h-16 bg-slate-200 rounded-full shadow-digital mb-4"><ComplianceIcon className="w-8 h-8 text-primary"/></div><h3 className="font-semibold text-slate-800">Globally Compliant</h3><p className="text-sm text-slate-600 mt-1">We adhere to strict KYC and AML regulations to prevent fraud.</p></div>
                    <div className="flex flex-col items-center"><div className="flex items-center justify-center w-16 h-16 bg-slate-200 rounded-full shadow-digital mb-4"><FundsProtectedIcon className="w-8 h-8 text-primary"/></div><h3 className="font-semibold text-slate-800">Funds Safeguarded</h3><p className="text-sm text-slate-600 mt-1">Customer funds are held in segregated accounts at top-tier banks.</p></div>
                </div>
                </div>
            </section>

            <section className="py-20 lg:py-24 bg-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-800">Performance You Can Count On</h2>
                    <p className="mt-3 text-slate-600 max-w-3xl mx-auto">Our infrastructure is built for speed, scale, and reliability, ensuring your financial operations run smoothly around the clock.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="bg-slate-200 p-8 rounded-2xl shadow-digital"><div className="flex items-center justify-center w-16 h-16 bg-slate-200 rounded-full shadow-digital mb-4 mx-auto"><LightningBoltIcon className="w-8 h-8 text-primary"/></div><h3 className="text-xl font-bold text-slate-800">Transfers in Minutes</h3><p className="text-sm text-slate-600 mt-2">Many of our popular transfer routes are completed in minutes, not days. Get your money where it needs to be, faster.</p></div>
                    <div className="bg-slate-200 p-8 rounded-2xl shadow-digital"><div className="flex items-center justify-center w-16 h-16 bg-slate-200 rounded-full shadow-digital mb-4 mx-auto"><TrendingUpIcon className="w-8 h-8 text-primary"/></div><h3 className="text-xl font-bold text-slate-800">Millions Processed Securely</h3><p className="text-sm text-slate-600 mt-2">We process millions of dollars in transactions securely every day, with a proven track record of safety and success.</p></div>
                    <div className="bg-slate-200 p-8 rounded-2xl shadow-digital"><div className="flex items-center justify-center w-16 h-16 bg-slate-200 rounded-full shadow-digital mb-4 mx-auto"><ServerIcon className="w-8 h-8 text-primary"/></div><h3 className="text-xl font-bold text-slate-800">99.99% Uptime</h3><p className="text-sm text-slate-600 mt-2">Our platform is built on resilient, highly-available infrastructure, ensuring you have access to your funds when you need them.</p></div>
                </div>
                </div>
            </section>

            <section className="py-20 lg:py-24 bg-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-800">Our Trusted Partners & Certifications</h2>
                        <p className="mt-3 text-slate-600 max-w-3xl mx-auto">We partner with industry leaders and adhere to global standards to ensure the integrity of our platform and the safety of your funds.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                        <div className="flex flex-col items-center text-center p-4 rounded-2xl shadow-digital hover:shadow-xl hover:-translate-y-1 cursor-pointer transition-all"><PlaidLogoIcon className="h-12 w-auto text-slate-800 transition duration-300" /><p className="text-sm text-slate-600 mt-4">Securely connect your bank accounts with Plaid's industry-leading technology.</p></div>
                        <div className="flex flex-col items-center text-center p-4 rounded-2xl shadow-digital hover:shadow-xl hover:-translate-y-1 cursor-pointer transition-all"><FdicInsuredIcon className="h-12 w-auto text-slate-800 transition duration-300" /><p className="text-sm text-slate-600 mt-4">Eligible funds are FDIC insured up to $250,000 through our partner banks.</p></div>
                        <div className="flex flex-col items-center text-center p-4 rounded-2xl shadow-digital hover:shadow-xl hover:-translate-y-1 cursor-pointer transition-all"><PciDssIcon className="h-12 w-auto text-slate-800 transition duration-300" /><p className="text-sm text-slate-600 mt-4">PCI DSS compliance ensures your sensitive payment information is handled securely.</p></div>
                        <div className="flex flex-col items-center text-center p-4 rounded-2xl shadow-digital hover:shadow-xl hover:-translate-y-1 cursor-pointer transition-all"><Soc2Icon className="h-12 w-auto text-slate-800 transition duration-300" /><p className="text-sm text-slate-600 mt-4">SOC 2 certified infrastructure demonstrates our commitment to data security.</p></div>
                    </div>
                </div>
            </section>
          </div>
        </main>

        <footer className="bg-slate-800 text-slate-400 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    <div>
                        <div className="flex items-center justify-center md:justify-start space-x-2">
                            <ApexBankLogo />
                            <h2 className="text-xl font-bold text-white">ApexBank</h2>
                        </div>
                        <p className="mt-4 text-sm">The Future of Global Banking. Today.</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-white tracking-wider uppercase">Quick Links</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-white tracking-wider uppercase">Connect With Us</h3>
                        <div className="flex justify-center md:justify-start space-x-6 mt-4">
                            <a href="#" aria-label="X" className="hover:text-white transition-transform transform hover:scale-110"><XSocialIcon className="w-6 h-6"/></a>
                            <a href="#" aria-label="LinkedIn" className="hover:text-white transition-transform transform hover:scale-110"><LinkedInIcon className="w-6 h-6"/></a>
                            <a href="#" aria-label="Instagram" className="hover:text-white transition-transform transform hover:scale-110"><InstagramIcon className="w-6 h-6"/></a>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-700 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} ApexBank. All rights reserved.</p>
                    <p className="mt-2">ApexBank is a financial technology company, not a bank. Banking services are provided by our licensed partners.</p>
                </div>
            </div>
        </footer>
      </div>
      {isLoginModalOpen && (
        <LoginModal 
            onLogin={() => onLogin(false)} 
            onClose={() => setIsLoginModalOpen(false)}
            onSwitchToCreateAccount={handleOpenCreateAccount} 
        />
      )}
      {isCreateAccountModalOpen && (
        <AccountCreationModal
            onClose={() => setIsCreateAccountModalOpen(false)}
            onCreateAccountSuccess={handleCreateAccountSuccess}
        />
      )}
    </>
  );
};