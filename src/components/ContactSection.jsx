import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MessageSquare, Send } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  contactConfig,
  getWhatsAppUrl,
  isEmailConfigured,
  isWhatsAppConfigured,
} from '../config/contactConfig';

const SERVICE_OPTIONS = [
  'OEM-independent engineering support',
  'Reverse engineering',
  '3D CAD modelling / mechanical design',
  '3D animation / visualisation',
  'CAD automation (SOLIDWORKS / Solid Edge / AutoCAD)',
  'Custom machine design support',
  'Not sure - help me identify the solution',
];

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
};

export default function ContactSection({ selectedService = '', onSelectService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: 'info' | 'warn', text: string }
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const emailReady = isEmailConfigured();
  const whatsappReady = isWhatsAppConfigured();

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!selectedService) nextErrors.service = 'Please select an engineering service.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please describe your requirement (at least 10 characters).';
    }
    return nextErrors;
  };

  const formatSummary = () =>
    [
      `Name: ${form.name.trim()}`,
      `Company: ${form.company.trim() || 'Not specified'}`,
      `Email: ${form.email.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim() || 'Not specified'}`,
      `Service Needed: ${selectedService}`,
      '',
      'Requirement Description:',
      form.message.trim(),
    ].join('\n');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'service') {
      onSelectService?.(value);
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleCopySummary = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'warn',
        text: 'Please complete the required fields highlighted above before copying your enquiry summary.',
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(formatSummary());
      setCopied(true);
      setStatus({
        type: 'info',
        text: 'Enquiry summary copied to your clipboard. You can paste it directly into an email or message.',
      });
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setStatus({
        type: 'warn',
        text: 'Clipboard access was blocked by your browser. You can copy your details manually from the form.',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'warn',
        text: 'Please fix the highlighted required fields before continuing.',
      });
      return;
    }

    setErrors({});

    if (contactConfig.enquiryApiEndpoint) {
      try {
        setSubmitting(true);
        const response = await fetch(contactConfig.enquiryApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, service: selectedService }),
        });
        if (!response.ok) {
          throw new Error(`Server responded with status ${response.status}`);
        }
        setStatus({
          type: 'info',
          text: 'Your enquiry has been submitted to the configured MECHVANTA endpoint.',
        });
        setForm(INITIAL_FORM);
        onSelectService?.('');
      } catch {
        setStatus({
          type: 'warn',
          text: 'Could not reach the configured enquiry server endpoint. Please try again or use direct email.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (!emailReady) {
      setStatus({
        type: 'warn',
        text: 'Preview mode: your enquiry details are validated, but no official email or backend endpoint is configured yet in src/config/contactConfig.js (currently YOUR-EMAIL@example.com). No message has been transmitted.',
      });
      return;
    }

    const mailtoUrl = `mailto:${contactConfig.enquiryEmail}?subject=${encodeURIComponent(
      `MECHVANTA Engineering Enquiry — ${selectedService}`
    )}&body=${encodeURIComponent(formatSummary())}`;

    window.location.href = mailtoUrl;
    setStatus({
      type: 'info',
      text: `Your email application has been opened addressed to ${contactConfig.enquiryEmail}. Please send the draft in your email app to deliver your enquiry.`,
    });
  };

  const whatsappHref = whatsappReady
    ? getWhatsAppUrl(
        selectedService
          ? `Hello MECHVANTA, I would like to discuss: ${selectedService}`
          : 'Hello MECHVANTA, I would like to discuss an engineering requirement.'
      )
    : '';

  return (
    <section id="contact" className="section-band section-band--obsidian bg-blueprint-grid">
      <div className="container contact-grid">
        <motion.div
          className="contact-info"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <span className="eyebrow">CONTACT &amp; ENQUIRY</span>
          <h2>Tell us what is stopping your engineering work.</h2>
          <p>
            Share a brief overview of your requirement. You can mention the machine,
            CAD platform, drawing or sample reference, or the repetitive task you want
            to automate. We will review the details and discuss the next step.
          </p>

          <div className="contact-meta-card">
            <small>WHAT YOU CAN INCLUDE</small>
            <strong>
              Problem description · CAD software · Drawing reference · Physical sample details · Desired output
            </strong>
          </div>

          <div className="contact-meta-card">
            <small>LOCATION</small>
            <strong>{contactConfig.location}</strong>
          </div>

          <div className="contact-meta-card">
            <small>DIRECT CONTACT CONFIGURATION</small>
            {emailReady ? (
              <strong>
                <Mail size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
                {contactConfig.enquiryEmail}
              </strong>
            ) : (
              <strong style={{ color: '#475569' }}>
                Placeholder active (<code>YOUR-EMAIL@example.com</code>). Set your verified
                business email &amp; WhatsApp in <code>src/config/contactConfig.js</code> before publishing.
              </strong>
            )}

            {whatsappReady && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
                style={{ marginTop: 10, width: 'fit-content' }}
              >
                <MessageSquare size={15} aria-hidden="true" />
                Chat on WhatsApp
              </a>
            )}
          </div>
        </motion.div>

        <motion.form
          className="enquiry-form-card"
          onSubmit={handleSubmit}
          noValidate
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
        >
          <span className="eyebrow">START AN ENGINEERING ENQUIRY</span>
          <h3 style={{ fontSize: '1.5rem', marginTop: 10 }}>
            Requirement Brief
          </h3>
          <p style={{ color: '#475569', fontSize: '0.86rem', marginTop: 6 }}>
            Fields marked with * are required.
          </p>

          <div className="enquiry-form-grid">
            <div className="field-group">
              <label htmlFor="enquiry-name">Your name *</label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                className={`field-input ${errors.name ? 'field-input--error' : ''}`}
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                required
              />
              {errors.name && <span className="field-error-text">{errors.name}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="enquiry-company">Company name</label>
              <input
                id="enquiry-company"
                name="company"
                type="text"
                className="field-input"
                placeholder="Company or plant name"
                value={form.company}
                onChange={handleChange}
              />
            </div>

            <div className="field-group">
              <label htmlFor="enquiry-email">Email address *</label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                className={`field-input ${errors.email ? 'field-input--error' : ''}`}
                placeholder="name@company.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                required
              />
              {errors.email && <span className="field-error-text">{errors.email}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="enquiry-phone">Phone / WhatsApp</label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                className="field-input"
                placeholder="Optional contact number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="field-group field-group--full">
              <label htmlFor="enquiry-service">What service do you need? *</label>
              <select
                id="enquiry-service"
                name="service"
                className={`field-input ${errors.service ? 'field-input--error' : ''}`}
                value={selectedService}
                onChange={handleChange}
                aria-invalid={Boolean(errors.service)}
                required
              >
                <option value="">Select a service</option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.service && <span className="field-error-text">{errors.service}</span>}
            </div>

            <div className="field-group field-group--full">
              <label htmlFor="enquiry-message">Describe your requirement *</label>
              <textarea
                id="enquiry-message"
                name="message"
                rows={4}
                className={`field-input ${errors.message ? 'field-input--error' : ''}`}
                placeholder="What is the engineering challenge, CAD platform, or expected output?"
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                required
                style={{ resize: 'vertical' }}
              />
              {errors.message && <span className="field-error-text">{errors.message}</span>}
            </div>
          </div>

          {status && (
            <div
              role="alert"
              className={`form-feedback ${
                status.type === 'warn' ? 'form-feedback--warn' : 'form-feedback--info'
              }`}
            >
              {status.text}
            </div>
          )}

          <div className="form-actions-row">
            <button
              type="submit"
              className="btn btn--primary"
              disabled={submitting}
              style={{ flex: '1 1 220px' }}
            >
              <Send size={15} aria-hidden="true" />
              {submitting
                ? 'Submitting...'
                : emailReady
                  ? 'Prepare Enquiry Email'
                  : 'Validate & Preview Enquiry'}
            </button>

            <button
              type="button"
              className="btn btn--ghost"
              onClick={handleCopySummary}
            >
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copied ? 'Copied Brief' : 'Copy Enquiry Brief'}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
