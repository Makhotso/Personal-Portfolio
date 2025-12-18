import React, { useState } from 'react';
import { SectionId } from '../types';
import { Mail, MapPin, Send, X, Monitor, ExternalLink, Terminal } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showOptions, setShowOptions] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOptions(true);
  };

  const getEmailLinks = () => {
    const recipient = 'thato.mphahlele@capaciti.org.za';
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);

    return {
      default: `mailto:${recipient}?subject=${subject}&body=${body}`,
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`,
      outlook: `https://outlook.live.com/default.aspx?path=/mail/action/compose&to=${recipient}&subject=${subject}&body=${body}`,
      yahoo: `https://compose.mail.yahoo.com/?to=${recipient}&subject=${subject}&body=${body}`
    };
  };

  const handleOptionClick = (url: string, isDefault: boolean) => {
    if (isDefault) {
      window.location.href = url;
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    setShowOptions(false);
  };

  const links = getEmailLinks();

  return (
    <section id={SectionId.CONTACT} className="py-12 relative overflow-hidden font-sans">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Terminal Header */}
        <div className="flex items-center gap-4 mb-12 text-xl md:text-2xl font-mono">
           <Terminal className="w-6 h-6 md:w-8 md:h-8 text-primary-400" />
           <div className="flex flex-wrap gap-2">
             <span className="text-primary-400 font-bold">user@portfolio:~/contact</span>
             <span className="text-slate-500 font-bold">$ ls -la</span>
           </div>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-md p-6 md:p-10 rounded-2xl border border-white/10 shadow-xl shadow-black/50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Let's Work Together</h2>
            <p className="text-slate-300 text-base">
              Have a project in mind or want to discuss the latest in Tech? Send me a message.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4} 
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none placeholder:text-slate-600"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-bold rounded-lg shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center"
            >
              <Send className="w-5 h-5 mr-2" />
              Send Message
            </button>
          </form>

          <div className="mt-8 flex flex-col md:flex-row items-center justify-between pt-6 border-t border-white/10 text-slate-400 text-sm">
             <div className="flex items-center mb-4 md:mb-0">
               <Mail className="w-4 h-4 mr-2" />
               thato.mphahlele@capaciti.org.za
             </div>
             <div className="flex items-center">
               <MapPin className="w-4 h-4 mr-2" />
               Johannesburg, South Africa
             </div>
          </div>
        </div>
      </div>

      {/* Email Options Modal */}
      {showOptions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-sm w-full shadow-2xl overflow-hidden relative">
            <button 
              onClick={() => setShowOptions(false)} 
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">Select Email Platform</h3>
              <p className="text-slate-400 text-sm mb-6">
                Choose how you would like to send your message to Thato.
              </p>
              
              <div className="space-y-3">
                <button 
                  onClick={() => handleOptionClick(links.default, true)}
                  className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all border border-slate-700 hover:border-primary-500/50 group"
                >
                  <div className="flex items-center">
                    <Monitor className="w-5 h-5 mr-3 text-primary-400" />
                    <span className="text-white font-medium">Default Email App</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white" />
                </button>

                <button 
                  onClick={() => handleOptionClick(links.gmail, false)}
                  className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all border border-slate-700 hover:border-red-500/50 group"
                >
                   <div className="flex items-center">
                    <Mail className="w-5 h-5 mr-3 text-red-500" />
                    <span className="text-white font-medium">Gmail</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white" />
                </button>

                <button 
                  onClick={() => handleOptionClick(links.outlook, false)}
                  className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all border border-slate-700 hover:border-blue-500/50 group"
                >
                   <div className="flex items-center">
                    <Mail className="w-5 h-5 mr-3 text-blue-500" />
                    <span className="text-white font-medium">Outlook</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white" />
                </button>

                <button 
                  onClick={() => handleOptionClick(links.yahoo, false)}
                  className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all border border-slate-700 hover:border-purple-500/50 group"
                >
                   <div className="flex items-center">
                    <Mail className="w-5 h-5 mr-3 text-purple-500" />
                    <span className="text-white font-medium">Yahoo Mail</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white" />
                </button>
              </div>
            </div>
            
            <div className="bg-slate-950 p-4 border-t border-slate-800 text-center">
               <button 
                onClick={() => setShowOptions(false)}
                className="text-slate-500 hover:text-white text-sm"
               >
                 Cancel
               </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;