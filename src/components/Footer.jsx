import React from 'react';

const Footer = () => {
  return (
    <div className="bg-[#E8D4C1] pt-20 pb-12 w-full">
        {/* Top Section: Stay Connected */}
        <div className="border border-[#8B5CF6] mx-8 p-12 mb-20 relative">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                 <h2 className="text-[#3E2F26] text-4xl md:text-5xl lg:text-6xl font-sans uppercase leading-tight max-w-2xl">
                     Stay Connected <br/> For Updates & Devotionals
                 </h2>
                 <div className="mt-8 md:mt-0 max-w-sm text-[#C8644C]">
                     <p className="font-serif text-lg leading-relaxed">
                         Stay connected with Resurrection Baptist Church for uplifting updates and devotionals delivered right to your inbox!
                     </p>
                 </div>
             </div>
        </div>

        {/* Accessibility Section */}
        <div className="px-8 max-w-5xl mb-24">
            <h3 className="text-[#C8644C] text-3xl md:text-5xl font-serif leading-tight">
                Our church is fully <br/>
                accessible, providing <br/>
                services for individuals <br/>
                with disabilities to ensure <br/>
                everyone can participate.
            </h3>
        </div>

        {/* Bottom Contacts */}
        <div className="px-8 flex flex-col md:flex-row justify-between items-start border-t border-[#3E2F26]/20 pt-12">
            <div className="mb-8 md:mb-0">
                <h4 className="text-[#3E2F26] text-xl font-sans uppercase tracking-widest mb-4">Email</h4>
                <p className="text-[#3E2F26] font-serif">dummy@gmail.com</p>
            </div>
            
            <div className="mb-8 md:mb-0">
                <h4 className="text-[#3E2F26] text-xl font-sans uppercase tracking-widest mb-4">Phone</h4>
                <p className="text-[#3E2F26] font-serif">xxxxxxxxxx</p>
            </div>

            <div className="max-w-xs text-right">
                 <p className="text-[#3E2F26] font-serif text-sm">
                     For assistance, please call our support line at xxxxxxxxxx, available 24/7.
                 </p>
            </div>
        </div>
    </div>
  );
};

export default Footer;
