import React, { useState } from 'react';

export const CTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Email submitted:', email);
      setEmail('');
      setIsSubmitting(false);
      // Here you would typically show a success message
    }, 1000);
  };

  return (
    <section className="px-5 py-20 max-sm:py-10">
      <div className="max-w-[700px] bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mx-auto p-12 rounded-lg border-[3px] border-[#111111] max-sm:p-8">
        <h2 className="text-[#111111] text-4xl font-black text-center leading-[1.2] mb-4 max-sm:text-[28px]">
          READY TO DOMINATE YOUR NICHE?
        </h2>
        <p className="text-[#666666] text-base text-center mb-8 max-sm:text-sm">
          Join the waitlist and get 5 free niche reports when we launch.
        </p>
        <form onSubmit={handleSubmit} className="flex gap-3 max-sm:flex-col">
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isSubmitting}
            className="flex-1 text-[#111111] text-base rounded px-5 py-3.5 border-[3px] border-[#111111] max-sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD700] disabled:opacity-50"
          />
          <button 
            type="submit"
            disabled={isSubmitting}
            className="bg-[#111111] text-white text-base font-bold rounded cursor-pointer px-8 py-3.5 border-[3px] border-[#111111] max-sm:text-center max-sm:text-sm hover:bg-[#333333] transition-colors disabled:opacity-50"
          >
            {isSubmitting ? 'SUBMITTING...' : 'GET ACCESS'}
          </button>
        </form>
      </div>
    </section>
  );
};
