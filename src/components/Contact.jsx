import React, { useState } from 'react';

// Helper function to simulate API call
const simulateApiCall = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 1500);
  });
};

function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));

    // Clear error on input
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName) {
      newErrors.fullName = 'This field is required.';
    }
    if (!formData.email) {
      newErrors.email = 'This field is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject) {
      newErrors.subject = 'Please select an inquiry type.';
    }
    if (!formData.message) {
      newErrors.message = 'This field is required.';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    // Return true if newErrors object is empty
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSuccess(false);

    if (validateForm()) {
      setIsSubmitting(true);
      try {
        await simulateApiCall();
        setIsSuccess(true);
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        });
      } catch (error) {
        setErrors({ form: 'There was an error sending your message. Please try again.' });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Contact Us</h1>
          <p className="hero-subtitle">Get in touch with our marketplace support team</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-section">
              {/* This .card will now get padding from the CSS above */}
              {/* I've also added .contact-form to match your original index.html structure */}
              <div className="card contact-form">
                <h2>Send us a Message</h2>
                <form id="contactForm" onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    {/* NO className="form-label" */}
                    <label htmlFor="fullName">Full Name *</label>
                    {/* NO className="form-control" */}
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      className={errors.fullName ? 'error' : ''}
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                    <div className="error-message" id="fullNameError">
                      {errors.fullName}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={errors.email ? 'error' : ''}
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <div className="error-message" id="emailError">
                      {errors.email}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className={errors.phone ? 'error' : ''}
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select
                      id="subject"
                      name="subject"
                      className={errors.subject ? 'error' : ''}
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select an inquiry type</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Buyer Support">Buyer Support</option>
                      <option value="Seller Support">Seller Support</option>
                      <option value="Account Issues">Account Issues</option>
                      <option value="Payment Issues">Payment Issues</option>
                      <option value="Product Inquiry">Product Inquiry</option>
                    </select>
                    <div className="error-message" id="subjectError">
                      {errors.subject}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      className={errors.message ? 'error' : ''}
                      rows="5"
                      placeholder="Tell us about your inquiry or how we can help you..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                    <div className="error-message" id="messageError">
                      {errors.message}
                    </div>
                  </div>

                  {/* Using your original .submit-btn class */}
                  <button typeIt="submit" className="submit-btn w-100" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>

                {isSuccess && (
                  <div id="successMessage" className="success-message">
                    ✓ Thank you! Your message has been sent successfully. We'll get back to you within
                    24 hours.
                  </div>
                )}
                {errors.form && (
                  <div id="formError" className="error-message" style={{ marginTop: '1rem', textAlign: 'center', color: '#dc3545', fontSize: '1rem' }}>
                    {errors.form}
                  </div>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div className="contact-info-section">
              <div className="card">
                <h3>Get in Touch</h3>
                <div className="contact-details">
                  <div className="contact-item">
                    <div className="contact-icon">📍</div>
                    <div className="contact-text">
                      <strong>Address</strong>
                      <p>
                        Model Street,
                        <br />
                        Model City
                      </p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">📞</div>
                    <div className="contact-text">
                      <strong>Phone</strong>
                      <p>xxxxx - xxxxx</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">✉️</div>
                    <div className="contact-text">
                      <strong>Email</strong>
                      <p>TrenDora@placeholder.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3>Connect With Us</h3>
                <div className="social-links">
                  <a href="#" className="social-link" target="_blank">
                    <span className="social-icon">💼</span>
                    <span>LinkedIn</span>
                  </a>
                  <a href="#" className="social-link" target="_blank">
                    <span className="social-icon">🐙</span>
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <div className="card">
                <h3>Why Contact Us?</h3>
                <ul className="benefits-list">
                  <li>24-hour response guarantee</li>
                  <li>Dedicated buyer & seller support</li>
                  <li>Secure marketplace transactions</li>
                  <li>Product listing assistance</li>
                  <li>Order & payment support</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Developer Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Development Team</h2>
          <div className="team-grid">
            <div className="developer-card card">
              <div className="developer-avatar">👩‍💻</div>
              <h3 className="developer-name">Amber Gupta</h3>
              <p className="developer-title">Lead Front-End Developer</p>
              <p className="developer-expertise">
                
              </p>
              <div className="developer-contact">
                <a href="mailto:amber0916.becse24@chitkara.edu.in">amber0916.becse24@chitkara.edu.in</a>
              </div>
              <div className="skills-tags">
                <span className="skill-tag">React</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">HTML5</span>
                <span className="skill-tag">CSS3</span>
              </div>
            </div>

            <div className="developer-card card">
              <div className="developer-avatar">👨‍💻</div>
              <h3 className="developer-name">Arnav Saini</h3>
              <p className="developer-title">Frontend Specialist</p>
              <p className="developer-expertise">
              </p>
              <div className="developer-contact">
                <a href="mailto:arnav0945.becse24@chitkara.edu.in">
                  arnav0945.becse24@chitkara.edu.in
                </a>
              </div>
              <div className="skills-tags">
                <span className="skill-tag">CSS3</span>
                <span className="skill-tag">HTML5</span>
                <span className="skill-tag">React</span>
                <span className="skill-tag">Node.js</span>
              </div>
            </div>

            <div className="developer-card card">
              <div className="developer-avatar">👨‍💻</div>
              <h3 className="developer-name">Aditya Goyal</h3>
              <p className="developer-title">Frontend Specialist</p>
              <p className="developer-expertise">
              </p>
              <div className="developer-contact">
                <a href="mailto:aditya0898.becse24@chitkara.edu.in">aditya0898.becse24@chitkara.edu.in</a>
              </div>
              <div className="skills-tags">
                <span className="skill-tag">HTML5</span>
                <span className="skill-tag">CSS3</span>
                <span className="skill-tag">React</span>
                <span className="skill-tag">Node.js</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item card">
              <h3 className="faq-question">
                How can I get support as a buyer on your marketplace?
              </h3>
              <p className="faq-answer">
                You can reach our buyer support team through this contact form, email us directly, or
                use the messaging system in your account. We respond within 24 hours.
              </p>
            </div>
            <div className="faq-item card">
              <h3 className="faq-question">I'm a seller - how do I get help with my listings?</h3>
              <p className="faq-answer">
                Our seller support team is here to help! Contact us through this form or email our
                seller support directly. We assist with product listings and account setup.
              </p>
            </div>
            <div className="faq-item card p-4">
              <h3 className="faq-question">
                What types of products can be sold on your marketplace?
              </h3>
              <p className="faq-answer">
                We support a wide variety of product categories. Check our seller guidelines or
                contact our team to verify if your products are suitable for our platform.
              </p> {/* <--- This tag was missing and an <img> was in its place */}
            </div>
            <div className="faq-item card">
              <h3 className="faq-question">How do payments and transactions work?</h3>
              <p className="faq-answer">
                Our secure platform handles all payments between buyers and sellers. We support
                multiple payment methods and ensure safe transactions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;