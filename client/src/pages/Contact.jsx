import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "general",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [fieldTouched, setFieldTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate individual fields in real-time
  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case "name":
        if (!value.trim()) {
          newErrors.name = "Full name is required";
        } else if (value.trim().length < 2) {
          newErrors.name = "Name must be at least 2 characters";
        } else if (!/^[a-zA-Z\s'-]+$/.test(value)) {
          newErrors.name = "❌ Name can only contain letters, spaces, hyphens, and apostrophes. No numbers allowed!";
        } else {
          delete newErrors.name;
        }
        break;

      case "email":
        if (!value.trim()) {
          newErrors.email = "Email address is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = "❌ Please enter a valid email address (e.g., user@example.com)";
        } else {
          delete newErrors.email;
        }
        break;

      case "phone":
        if (value.trim()) {
          // Only allow numbers, spaces, hyphens, plus, and parentheses
          if (!/^[\d\s\-\+()]+$/.test(value)) {
            newErrors.phone = "❌ Phone can only contain numbers, spaces, hyphens, +, and parentheses. No letters!";
          } else if (value.replace(/\D/g, "").length < 7) {
            newErrors.phone = "❌ Phone number must have at least 7 digits";
          } else {
            delete newErrors.phone;
          }
        } else {
          delete newErrors.phone;
        }
        break;

      case "message":
        if (!value.trim()) {
          newErrors.message = "Message is required";
        } else if (value.trim().length < 10) {
          newErrors.message = "❌ Message must be at least 10 characters";
        } else {
          delete newErrors.message;
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return !newErrors[name];
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Live validation as user types
    if (fieldTouched[name]) {
      validateField(name, value);
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setFieldTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (!/^[a-zA-Z\s'-]+$/.test(formData.name)) {
      newErrors.name = "❌ Name can only contain letters, spaces, hyphens, and apostrophes. No numbers allowed!";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "❌ Please enter a valid email address (e.g., user@example.com)";
    }

    // Phone validation (optional but if provided, must be valid)
    if (formData.phone.trim()) {
      if (!/^[\d\s\-\+()]+$/.test(formData.phone)) {
        newErrors.phone = "❌ Phone can only contain numbers, spaces, hyphens, +, and parentheses. No letters!";
      } else if (formData.phone.replace(/\D/g, "").length < 7) {
        newErrors.phone = "❌ Phone number must have at least 7 digits";
      }
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "❌ Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Mark all fields as touched
      setFieldTouched({
        name: true,
        email: true,
        phone: true,
        message: true,
      });

      // Validate form
      const newErrors = validateForm();

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setIsSubmitting(false);
        
        // Alert user about errors
        const errorList = Object.values(newErrors).join("\n");
        alert(`⚠️ Please fix the following errors:\n\n${errorList}`);
        return;
      }

      // Clear errors if validation passes
      setErrors({});

      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Show success message
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "general", message: "" });
      setFieldTouched({});

      // Hide success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      setErrors({ submit: "❌ An error occurred. Please try again." });
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
      ),
      title: "Email",
      value: "support@gmail.com",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
      ),
      title: "Phone",
      value: "XXXXXX7643",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      ),
      title: "Location",
      value: "Noida",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      ),
      title: "Response time",
      value: "Within 24 hours",
    },
  ];

  const subjectOptions = [
    { value: "general", label: "General inquiry" },
    { value: "feature", label: "Feature request" },
    { value: "bug", label: "Report a bug" },
    { value: "partnership", label: "Partnership" },
  ];

  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <p className="eyebrow">Contact</p>
          <h1>Get in touch with us.</h1>
          <p className="hero-sub">
            Have a question about crop recommendations or need support? Reach out anytime.
          </p>
        </div>
      </section>

      <section className="contact-container">
        <div className="contact-left">
          <h2>Send us a message</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">
                Full Name 
                <span className="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your full name (letters only)"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.name ? "input-error" : ""}
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="email">
                Email Address 
                <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.email ? "input-error" : ""}
              />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                Phone (optional)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+91 9876543210 (numbers only)"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.phone ? "input-error" : ""}
              />
              {errors.phone && <p className="error-text">{errors.phone}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              >
                {subjectOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">
                Message 
                <span className="required">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us what's on your mind... (min 10 characters)"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.message ? "input-error" : ""}
              />
              {errors.message && <p className="error-text">{errors.message}</p>}
            </div>

            {errors.submit && <p className="error-text" style={{ marginTop: "12px" }}>{errors.submit}</p>}

            <button 
              type="submit" 
              className="btn-gold"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>

            {submitted && (
              <p className="success-msg">
                ✓ Thanks! We'll get back to you within 24 hours.
              </p>
            )}
          </form>
        </div>

        <div className="contact-right">
          <h2>Other ways to reach us</h2>
          <div className="contact-cards">
            {contactInfo.map((info, idx) => (
              <div key={idx} className="contact-card">
                <div className="card-icon">
                  {info.icon}
                </div>
                <div>
                  <p className="card-title">{info.title}</p>
                  <p className="card-value">{info.value}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="contact-note">
            We read every message and try to respond as soon as possible. For urgent issues, 
            please call the phone number above.
          </p>
        </div>
      </section>

      <section className="contact-cta">
        <div>
          <h2>Ready to find your ideal crop?</h2>
          <p>Start a recommendation now.</p>
        </div>
        <a href="/recommend" className="btn-green">
          Get Started
        </a>
      </section>
    </>
  );
}