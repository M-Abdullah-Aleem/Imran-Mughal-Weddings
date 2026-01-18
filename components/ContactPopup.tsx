
import React, { useState } from 'react';
import { X, Calendar, MapPin, Send } from 'lucide-react';

interface ContactPopupProps {
  onClose: () => void;
}

const ContactPopup: React.FC<ContactPopupProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    location: '',
    otherLocation: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const loc = formData.location === 'Other' ? formData.otherLocation : formData.location;
    const waMessage = `Hello Imran Mughal Weddings,\n\nI'm interested in booking your services.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEvent Date: ${formData.date}\nLocation: ${loc}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/923117013491?text=${encodeURIComponent(waMessage)}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />
      
      <div className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-white/40 hover:text-white bg-white/5 p-2 rounded-full transition-all"
        >
          <X size={24} />
        </button>

        <div className="p-10">
          <div className="mb-8">
            <h3 className="text-3xl font-bold serif text-amber-200 mb-2">Book Your Memories</h3>
            <p className="text-gray-400 text-sm">Fill out the details below and we'll reach out to customize your perfect package.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold ml-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ali Ahmed"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 outline-none focus:border-amber-500 transition-all text-sm"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="03123456789"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 outline-none focus:border-amber-500 transition-all text-sm"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold ml-1">Event Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500" size={16} />
                  <input 
                    type="date" 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 outline-none focus:border-amber-500 transition-all text-sm text-gray-300"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold ml-1">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500" size={16} />
                  <select 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-5 py-3.5 outline-none focus:border-amber-500 transition-all text-sm text-gray-300 appearance-none"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  >
                    <option value="" disabled className="bg-neutral-900">Select Area</option>
                    <option value="DHA" className="bg-neutral-900">DHA</option>
                    <option value="Gulberg" className="bg-neutral-900">Gulberg</option>
                    <option value="Bahria Town" className="bg-neutral-900">Bahria Town</option>
                    <option value="Model Town" className="bg-neutral-900">Model Town</option>
                    <option value="Other" className="bg-neutral-900">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {formData.location === 'Other' && (
              <div className="space-y-1 animate-in slide-in-from-top-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold ml-1">Specify Location</label>
                <input 
                  type="text" 
                  placeholder="Enter Area Name"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 outline-none focus:border-amber-500 transition-all text-sm"
                  value={formData.otherLocation}
                  onChange={(e) => setFormData({...formData, otherLocation: e.target.value})}
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold ml-1">Additional Message</label>
              <textarea 
                rows={3}
                placeholder="Share your vision or any specific requirements..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 outline-none focus:border-amber-500 transition-all text-sm resize-none"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-2xl font-bold mt-4 shadow-xl shadow-amber-900/40 transition-all flex items-center justify-center gap-2 transform hover:scale-[1.02] active:scale-100"
            >
              <Send size={18} />
              Send Booking Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPopup;
