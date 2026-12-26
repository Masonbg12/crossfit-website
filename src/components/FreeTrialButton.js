import React, { useState, useRef } from "react";
import { Modal, Button, Form, Alert } from "react-bootstrap";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";

// EmailJS config. The public key is meant to be public; abuse is limited by the
// guards below plus reCAPTCHA, which EmailJS verifies server-side when it is
// turned on for the template in the EmailJS dashboard.
const EMAILJS_SERVICE_ID = "service_lolt6yf";
const EMAILJS_TEMPLATE_ID = "template_dh1135e";
const EMAILJS_PUBLIC_KEY = "3B1c_7NdFQM5223JR";

// Google reCAPTCHA v2 ("I'm not a robot" checkbox) site key, set at build time.
const RECAPTCHA_SITE_KEY = process.env.REACT_APP_RECAPTCHA_SITE_KEY;

// Bot guards
const MIN_FILL_TIME_MS = 3000; // humans can't fill six fields in under 3 seconds

emailjs.init({
  publicKey: EMAILJS_PUBLIC_KEY,
  blockHeadless: true, // refuse headless browsers (Puppeteer, Playwright, etc.)
  limitRate: { id: "free-trial", throttle: 30000 }, // at most one send per 30s per browser
});

// Options for class times
const classOptions = [
  "Monday 5:30 AM", "Monday 8:30 AM", "Monday 12 PM", "Monday 4:30 PM", "Monday 5:30 PM", "Monday 6:30 PM",
  "Tuesday 5:30 AM", "Tuesday 8:30 AM", "Tuesday 12 PM", "Tuesday 4:30 PM", "Tuesday 5:30 PM",
  "Wednesday 5:30 AM", "Wednesday 8:30 AM", "Wednesday 12 PM", "Wednesday 4:30 PM", "Wednesday 5:30 PM", "Wednesday 6:30 PM",
  "Thursday 5:30 AM", "Thursday 8:30 AM", "Thursday 12 PM", "Thursday 4:30 PM", "Thursday 5:30 PM",
  "Friday 5:30 AM", "Friday 8:30 AM", "Friday 12 PM", "Friday 4:30 PM", "Friday 5:30 PM",
  "Saturday 9:30 AM",
  "Yoga Wednesday 6:00 PM", "Yoga Friday 9:30 AM"
];

// regex patterns for validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^(\+?\d{1,2}\s?)?(\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}$/;

const FreeTrialButton = ({ 
  buttonText = "Start Now", 
  variant = "primary", 
  size = "md",
  style = {},
  className = ""
}) => {
  const initialForm = {
    name: "",
    phone: "",
    email: "",
    classTime: "",
    crossfitExperience: "",
    visitType: "",
    website: "", // honeypot: hidden from people, bots fill it in
  };

  // State variables
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [validated, setValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [captchaToken, setCaptchaToken] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const openedAtRef = useRef(0);
  const recaptchaRef = useRef(null);

  // Send email using EmailJS API
  const sendEmail = async (formData, token) => {
    try {
      const result = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        classTime: formData.classTime,
        crossfitExperience: formData.crossfitExperience,
        visitType: formData.visitType,
        "g-recaptcha-response": token,
      });
      return result.status === 200;
    } catch (error) {
      if (error instanceof EmailJSResponseStatus) {
        console.error("EmailJS error:", error.status, error.text);
      } else {
        console.error("EmailJS error:", error);
      }
      return false;
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: "" });
  };
  
  // Validate form fields
  const validateFields = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = "Please enter your name.";
    if (!form.phone.trim()) {
      errors.phone = "Please enter your phone number.";
    } else if (!phoneRegex.test(form.phone.trim())) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!form.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!emailRegex.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!form.classTime) errors.classTime = "Please select a class.";
    if (!form.crossfitExperience) errors.crossfitExperience = "Please select an experience.";
    if (!form.visitType) errors.visitType = "Please select an option.";
    return errors;
  };

  // Reset form to initial state
  const resetForm = () => {
    setForm(initialForm);
    setValidated(false);
    setSubmitted(false);
    setError("");
    setFieldErrors({});
    setCaptchaToken(null);
    setIsSending(false);
    recaptchaRef.current?.reset();
  };

  // Handle modal open
  const handleOpen = () => {
    openedAtRef.current = Date.now();
    setShowModal(true);
  };

  // Handle modal close
  const handleClose = () => {
    resetForm();
    setShowModal(false);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidated(true);
    setError("");
    const errors = validateFields();
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setError("Please correct the errors in the form.");
      return;
    }

    // Bot guards: a filled honeypot or an instant submit is a bot. Show the
    // normal thank-you so the bot gets no signal, but send nothing.
    const tooFast = Date.now() - openedAtRef.current < MIN_FILL_TIME_MS;
    if (form.website || tooFast) {
      setSubmitted(true);
      return;
    }

    if (RECAPTCHA_SITE_KEY && !captchaToken) {
      setError("Please check the \"I'm not a robot\" box.");
      return;
    }

    setIsSending(true);
    const success = await sendEmail(form, captchaToken);
    setIsSending(false);
    if (success) {
      setSubmitted(true);
    } else {
      // A reCAPTCHA token works once, so make them tick the box again.
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
      setError("There was an error sending your request. Please try again or contact CrossFit XLR8.");
    }
  };

  return (
    <>
      {/* Free Trial Button */}
      <Button
        variant={variant}
        size={size}
        className={className}
        style={{ cursor: "pointer", ...style }}
        onClick={handleOpen}
      >
        {buttonText}
      </Button>

      {/* Free Trial Modal */}
      <Modal
        centered
        show={showModal}
        onHide={handleClose}
      >
        <Modal.Header closeButton>
          <Modal.Title>Free Trial Sign Up</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {submitted ? (
            <Alert
              variant="success"
              onClose={() => {
                setSubmitted(false);
                resetForm();
                setShowModal(false);
              }}
            >
              Thank you for signing up! We will see you at your selected class time. If you have any questions or need to reschedule, please contact us at <a href="tel:361-441-8886">361-441-8886</a>. This is just to give a heads-up to the coach. Please show up 5 minutes early and let the coach know you're there.
            </Alert>
          ) : (
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="freeTrialName">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  required
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  isInvalid={!!fieldErrors.name}
                />
                <Form.Control.Feedback type="invalid">
                  {fieldErrors.name}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="freeTrialPhone">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  required
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  isInvalid={!!fieldErrors.phone}
                />
                <Form.Control.Feedback type="invalid">
                  {fieldErrors.phone}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="freeTrialEmail">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  isInvalid={!!fieldErrors.email}
                />
                <Form.Control.Feedback type="invalid">
                  {fieldErrors.email}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="freeTrialClass">
                <Form.Label>Select a Class</Form.Label>
                <Form.Select
                  required
                  name="classTime"
                  value={form.classTime}
                  onChange={handleChange}
                  isInvalid={!!fieldErrors.classTime}
                >
                  <option value="">Please select a class...</option>
                  {classOptions.map((option, idx) => (
                    <option key={idx} value={option}>{option}</option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {fieldErrors.classTime}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="freeTrialExperience">
                <Form.Label>CrossFit Experience</Form.Label>
                <Form.Select
                  required
                  name="crossfitExperience"
                  value={form.crossfitExperience}
                  onChange={handleChange}
                  isInvalid={!!fieldErrors.crossfitExperience}
                >
                  <option value="">Please select an experience...</option>
                  <option value="first time CrossFitter">first time CrossFitter</option>
                  <option value="done a few classes, but may need help with functional technique">done a few classes, but may need help with functional technique</option>
                  <option value="experienced CrossFitter">experienced CrossFitter</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {fieldErrors.crossfitExperience}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="freeTrialVisitType">
                <Form.Label>Is this a one time visit (drop-in) or are you possibly interested in a membership?</Form.Label>
                <Form.Select
                  required
                  name="visitType"
                  value={form.visitType}
                  onChange={handleChange}
                  isInvalid={!!fieldErrors.visitType}
                >
                  <option value="">Please select an option...</option>
                  <option value="Drop-in">Drop-in</option>
                  <option value="I am interested in a membership">I am interested in a membership</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {fieldErrors.visitType}
                </Form.Control.Feedback>
              </Form.Group>
              {/* Honeypot: off-screen and skipped by keyboard and screen readers */}
              <div
                aria-hidden="true"
                style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}
              >
                <label htmlFor="freeTrialWebsite">Website</label>
                <input
                  id="freeTrialWebsite"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>
              {RECAPTCHA_SITE_KEY && (
                <div className="mb-3 d-flex justify-content-center">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={RECAPTCHA_SITE_KEY}
                    onChange={(token) => {
                      setCaptchaToken(token);
                      setError("");
                    }}
                    onExpired={() => setCaptchaToken(null)}
                  />
                </div>
              )}
              {error && <Alert variant="danger">{error}</Alert>}
              <Button variant="primary" type="submit" className="w-100" disabled={isSending}>
                {isSending ? "Sending..." : "Submit"}
              </Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default FreeTrialButton;