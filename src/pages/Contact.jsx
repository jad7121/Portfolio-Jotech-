import { useState, useRef } from 'react';
import { Mail, MapPin, Phone, Send, MessageCircle } from 'lucide-react';
import styles from './Contact.module.css';

// 1. Import GSAP
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Contact = () => {
  const container = useRef(); // Ref for GSAP scoping
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const phoneNumber = "233509449106"; 
  const message = "Hi Jotech, I saw your portfolio and would like to connect!";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  // 2. Entrance Animations
  useGSAP(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(`.${styles.header} h1`, { y: 30, opacity: 0, duration: 0.8 })
          .from(`.${styles.header} p`, { y: 20, opacity: 0, duration: 0.8 }, "-=0.4")
          .from(`.${styles.infoCard}`, { x: -50, opacity: 0, duration: 0.8 }, "-=0.6")
          .from(`.${styles.whatsappCard}`, { x: -50, opacity: 0, duration: 0.8 }, "-=0.6")
          .from(`.${styles.form}`, { x: 50, opacity: 0, duration: 0.8 }, "-=0.8")
          .from(`.${styles.inputGroup}`, {
              y: 20,
              opacity: 0,
              stagger: 0.15,
              duration: 0.6
          }, "-=0.4");
  }, { scope: container });

  // 3. Hover Interactions
  const handleMouseEnter = (e) => {
    gsap.to(e.currentTarget, { scale: 1.03, duration: 0.3, ease: "power2.out" });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.3, ease: "power2.in" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple Validation Animation (Shake)
    if (!formData.name || !formData.email) {
      gsap.to(`.${styles.form}`, { x: 10, repeat: 3, yoyo: true, duration: 0.05 });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // 4. Success Animation
      gsap.fromTo(`.${styles.submitBtn}`, 
        { backgroundColor: "#22c55e" }, 
        { backgroundColor: "#007bff", duration: 1.5 }
      );
      
      alert(`Thanks ${formData.name}! Message sent successfully.`);
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className={styles.container} ref={container}>
      <div className={styles.header}>
        <h1>Get in <span className={styles.highlight}>Touch</span></h1>
        <p>Have a project in mind? Let's build something awesome together.</p>
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.infoSection}>
          <div className={styles.infoCard}>
            <h3>Contact Information</h3>
            <div className={styles.infoItem}><Mail className={styles.icon} /><span>joseph@example.com</span></div>
            <div className={styles.infoItem}><Phone className={styles.icon} /><span>+233 50 944 9106</span></div>
            <div className={styles.infoItem}><MapPin className={styles.icon} /><span>Accra, Ghana</span></div>
          </div>

          <a 
            href={whatsappUrl}
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.whatsappCard}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{ textDecoration: 'none' }}
          >
            <div className={styles.waIconBox}>
              <MessageCircle size={32} color="white" />
            </div>
            <div className={styles.waText}>
              <span>Chat on WhatsApp</span>
              <small>Click to send a message directly</small>
            </div>
          </a>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <h3>Send a Message</h3>
          
          <div className={styles.inputGroup}>
            <label>Your Name</label>
            <input name="name" value={formData.


name} onChange={handleChange} placeholder="John Doe" required />
          </div>

          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
          </div>

          <div className={styles.inputGroup}>
            <label>Message</label>
            <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." rows="5" required />
          </div>

          <button 
            type="submit" 
            className={styles.submitBtn} 
            disabled={isSubmitting}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {isSubmitting ? 'Sending...' : (
              <>Send Message <Send size={18} /></>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;