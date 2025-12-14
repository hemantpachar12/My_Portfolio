import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  
  const EMAILJS_SERVICE_ID = 'service_nowsmza';
  const EMAILJS_TEMPLATE_ID = 'template_3gdm11r';
  const EMAILJS_PUBLIC_KEY = 'geqkp4-LaKK2CwFbf';
  
  const yourEmail = 'hemantpachar122002@gmail.com';
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.user_name.trim()) {
      newErrors.user_name = 'Name is required';
    }
    
    if (!formData.user_email.trim()) {
      newErrors.user_email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.user_email)) {
      newErrors.user_email = 'Email is invalid';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    return newErrors;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('');
    
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form.current,
        EMAILJS_PUBLIC_KEY
      );
      
      setSubmitStatus('success');
      setFormData({ user_name: '', user_email: '', message: '' });
      
      setTimeout(() => {
        setSubmitStatus('');
      }, 5000);
      
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="border-b border-purple-900 py-4 md:mb-20  my-10        lg:m-6 md:mx-20 mx-4">
      <h2 className="md:text-4xl text-3xl text-center md:py-10 py-6 font-thin">Get in Touch</h2>
      
      <div className="max-w-2xl mx-auto md:px-4 px-2">
        {/* Status Messages - Mobile Optimized */}
        {submitStatus === 'success' && (
          <div className="mb-6 p-3 md:p-4 bg-green-900/30 border border-green-700 rounded-lg text-green-300 text-center text-sm md:text-base">
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Message sent successfully! I'll get back to you soon.
            </div>
          </div>
        )}
        
        {submitStatus === 'error' && (
          <div className="mb-6 p-3 md:p-4 bg-red-900/30 border border-red-700 rounded-lg text-red-300 text-center text-sm md:text-base">
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              Failed to send message. Please try again or email me directly.
            </div>
          </div>
        )}
        
        <form ref={form} onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
          {/* Name Field */}
          <div>
            <label htmlFor="user_name" className="block text-sm font-medium text-gray-300 mb-1 md:mb-2">
              Your Name *
            </label>
            <input
              type="text"
              id="user_name"
              name="user_name"
              value={formData.user_name}
              onChange={handleChange}
              className={`w-full px-3 md:px-4 py-2 md:py-3 bg-gray-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200 text-sm md:text-base ${
                errors.user_name ? 'border-red-500' : 'border-gray-700'
              }`}
              placeholder="Enter your name"
            />
            {errors.user_name && (
              <p className="mt-1 text-xs md:text-sm text-red-400">{errors.user_name}</p>
            )}
          </div>
          
          {/* Email Field */}
          <div>
            <label htmlFor="user_email" className="block text-sm font-medium text-gray-300 mb-1 md:mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="user_email"
              name="user_email"
              value={formData.user_email}
              onChange={handleChange}
              className={`w-full px-3 md:px-4 py-2 md:py-3 bg-gray-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200 text-sm md:text-base ${
                errors.user_email ? 'border-red-500' : 'border-gray-700'
              }`}
              placeholder="your@email.com"
            />
            {errors.user_email && (
              <p className="mt-1 text-xs md:text-sm text-red-400">{errors.user_email}</p>
            )}
          </div>
          
          {/* Message Field */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1 md:mb-2">
              Your Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              className={`w-full px-3 md:px-4 py-2 md:py-3 bg-gray-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200 text-sm md:text-base resize-none ${
                errors.message ? 'border-red-500' : 'border-gray-700'
              }`}
              placeholder="Write your message here..."
            />
            {errors.message && (
              <p className="mt-1 text-xs md:text-sm text-red-400">{errors.message}</p>
            )}
          </div>
          
          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 text-sm md:text-base ${
                isSubmitting
                  ? 'bg-purple-800 cursor-not-allowed opacity-75'
                  : 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 active:scale-95 shadow-lg hover:shadow-xl'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Send Message
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </span>
              )}
            </button>
            <p className="text-xs text-gray-400 text-center mt-2">
              * Required fields
            </p>
          </div>
        </form>
        
        {/* Divider */}
        <div className="relative my-8 md:my-12">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-800"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-3 bg-gray-900 text-gray-400">Or</span>
          </div>
        </div>
        
        {/* Email Display Section */}
        <div className="text-center p-4 md:p-6 rounded-lg bg-gray-800/30 border border-gray-700/50">
          <p className="text-gray-400 mb-1 text-sm md:text-base">
            Email me directly at
          </p>
          <a 
            href={`mailto:${yourEmail}`}
            className="inline-block text-sm md:text-lg font-light text-purple-400 hover:text-purple-300 transition duration-200 break-all"
          >
            {yourEmail}
          </a>
          
          {/* Quick Action Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            <button
              onClick={() => navigator.clipboard.writeText(yourEmail)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-700/30 hover:bg-gray-700/50 text-gray-300 rounded-lg transition duration-200 text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy Email
            </button>
          </div>
          
          <p className="text-xs md:text-sm text-gray-500 mt-2 flex items-center justify-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            I typically respond within 24 hours
          </p>
        </div>
        
        {/* Social/Contact Info */}
        <div className="mt-6 text-center">
          <p className="text-gray-500 text-xs md:text-sm">
            Looking forward to connecting with you!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;