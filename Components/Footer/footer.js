"use client";
import '../Footer/footer.module.css'


const Footer = () => {
  return (
    // The outer div with `relative` is a container for the absolute-positioned "Top" button.
    <div className="relative bg-[#16261A]">
      <footer className="text-[#fff] font-light tracking-wider px-6 sm:px-12 pt-[130px] pb-[30px] max-w-screen-2xl mx-auto">
        
        {/* --- TOP SECTION (UNCHANGED) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 text-center mb-16">
          
          {/* Column 1: Contact Us */}
          <div className="flex flex-col items-center px-4">
            <h3 className="uppercase text-md tracking-[0.2em] mb-6">Contact Us</h3>
            <div className="font-[16px] text-[#d5d8ce] space-y-2 font-normal tracking-normal">
              <p>T. +12 344 0567899</p>
              <p>M. fidalgo@example.com</p>
            </div>
          </div>

          {/* Column 2: Address (with vertical borders on medium screens and up) */}
          <div className="flex flex-col items-center px-4 md:border-x md:border-white/20">
            <h3 className="uppercase text-md tracking-[0.2em] mb-6">Address</h3>
            <div className="font-[16px] text-[#d5d8ce] space-y-2 font-normal tracking-normal">
              <p>Piazza Della Signoria, 12</p>
              <p>21562 . Firenze . Italy</p>
            </div>
          </div>

          {/* Column 3: Opening Hours */}
          <div className="flex flex-col items-center px-4">
            <h3 className="uppercase text-md tracking-[0.2em] mb-6">Opening Hours</h3>
            <div className="font-[16px] text-[#d5d8ce] space-y-2 font-normal tracking-normal">
              <p>Everyday : From 12.30 To 23.00</p>
              <p>Kitchen Closes At 22.00</p>
            </div>
          </div>
        </div>

        {/* --- UPDATED BOTTOM SECTION (REPLACED) --- */}

        {/* Central Logo and Flanking Lines */}
        <div className="flex items-center pt-[100px] gap-6 sm:gap-8 mb-6">
          <div className="flex-grow h-[1px] bg-white/20" />
          <h2 className="text-3xl sm:text-4xl tracking-[0.3em] font-normal flex-shrink-0 text-white/90">FIDALGO</h2>
          <div className="flex-grow h-[1px] bg-white/20" />
        </div>

        {/* Socials & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-y-4">
          <div className="flex items-center gap-3 sm:gap-4 text-xs uppercase tracking-[0.15em]">
            <a href="#" className="hover:text-white transition-colors">Pinterest</a>
            <span className="text-[#8d7356]">◊</span>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <span className="text-[#8d7356]">◊</span>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
          <p className="text-xs uppercase tracking-[0.1em] text-white/60">
            © 2024 QODE INTERACTIVE. ALL RIGHTS RESERVED
          </p>
        </div>

   
        <a href="#" aria-label="Back to top" className='absolute bottom-28 right-10 hidden lg:flex items-center justify-center w-12 h-10 border border-[#B58C67] text-xs uppercase tracking-widest hover:bg-white/10 transition-colors'>
          TOP
        </a>
      </footer>
    </div>
  );
};

export default Footer;