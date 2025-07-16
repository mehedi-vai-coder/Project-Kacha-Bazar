import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const ContactSection = () => {
    // Simple captcha text - random chars for demo
    const [captcha, setCaptcha] = useState(generateCaptcha());
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        mobile: "",
        email: "",
        message: "",
        captchaInput: "",
    });
    const [formErrors, setFormErrors] = useState({});
    const [submitSuccess, setSubmitSuccess] = useState(null);

    function generateCaptcha() {
        // Simple 5 char captcha
        const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%";
        let result = "";
        for (let i = 0; i < 5; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const errors = {};
        if (!formData.firstName.trim()) errors.firstName = "First Name is required";
        if (!formData.lastName.trim()) errors.lastName = "Last Name is required";
        if (!formData.mobile.trim()) errors.mobile = "Mobile No is required";
        if (!formData.email.trim()) {
            errors.email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email.trim())
        ) {
            errors.email = "Invalid email address";
        }
        if (!formData.captchaInput.trim()) {
            errors.captchaInput = "Please enter captcha";
        } else if (formData.captchaInput.trim() !== captcha) {
            errors.captchaInput = "Captcha does not match";
        }
        return errors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errors = validate();
        setFormErrors(errors);

        if (Object.keys(errors).length === 0) {
            // Here you can handle actual form submission (API call etc)
            setSubmitSuccess(true);
            setFormData({
                firstName: "",
                lastName: "",
                mobile: "",
                email: "",
                message: "",
                captchaInput: "",
            });
            setCaptcha(generateCaptcha());
        } else {
            setSubmitSuccess(false);
        }
    };

    return (
        <section className="max-w-7xl mx-auto px-6 py-12 bg-gray-50 rounded-lg shadow-lg flex flex-col md:flex-row gap-10">
            {/* Left Side - Contact Info Cards */}
            <div className="md:w-1/2 grid grid-cols-2 gap-6">
                <InfoCard
                    icon={<FaPhoneAlt className="text-3xl text-blue-900" />}
                    title="Phone Number"
                    details="+8801310715387"
                />
                <InfoCard
                    icon={<FaEnvelope className="text-3xl text-blue-900" />}
                    title="Email"
                    details={
                        <>
                            <a href="mailto:info@expertwebdesigning.com" className="hover:underline">
                                info@expertwebdesigning.com
                            </a>
                            <br />
                            <a href="mailto:sales@expertwebdesigning.com" className="hover:underline">
                                sales@expertwebdesigning.com
                            </a>
                        </>
                    }
                />
                <InfoCard
                    icon={<FaMapMarkerAlt className="text-3xl text-blue-900" />}
                    title="Location"
                    details={
                        <>
                            Noakhali, Basurhat Companigonj, <br />
                            - 3850
                        </>
                    }
                />
                <InfoCard
                    icon={<FaClock className="text-3xl text-blue-900" />}
                    title="Working Hours"
                    details={
                        <>
                            Monday To Saturday
                            <br />
                            09:00 AM To 06:00 PM
                        </>
                    }
                />
            </div>

            {/* Right Side - Contact Form */}
            <div className="md:w-1/2 bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold mb-6 text-blue-900">Contact Us</h3>
                {submitSuccess === true && (
                    <p className="mb-4 text-green-600 font-semibold">
                        Your message has been sent successfully!
                    </p>
                )}
                {submitSuccess === false && (
                    <p className="mb-4 text-red-600 font-semibold">
                        Please fix the errors below and try again.
                    </p>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <InputField
                            label="First Name *"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            error={formErrors.firstName}
                        />
                        <InputField
                            label="Last Name *"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            error={formErrors.lastName}
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <InputField
                            label="Mobile No *"
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleChange}
                            error={formErrors.mobile}
                        />
                        <InputField
                            label="Email ID *"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            error={formErrors.email}
                        />
                    </div>

                    <div className="mb-4">
                        <label
                            htmlFor="message"
                            className="block mb-1 font-medium text-gray-700"
                        >
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                            placeholder="Your message here..."
                        ></textarea>
                    </div>

                    <div className="mb-4">
                        <label
                            htmlFor="captcha"
                            className="block mb-1 font-medium text-gray-700"
                        >
                            Please type the characters *
                        </label>
                        <div className="flex items-center gap-4">
                            <div className="bg-gray-200 rounded-md px-4 py-2 text-xl font-mono tracking-widest select-all cursor-pointer user-select-none">
                                {captcha}
                            </div>
                            <input
                                id="captcha"
                                name="captchaInput"
                                type="text"
                                value={formData.captchaInput}
                                onChange={handleChange}
                                className={`border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-600 ${formErrors.captchaInput ? "border-red-500" : "border-gray-300"
                                    }`}
                                placeholder="Enter captcha"
                            />
                        </div>
                        {formErrors.captchaInput && (
                            <p className="text-red-600 mt-1 text-sm">{formErrors.captchaInput}</p>
                        )}
                        <p className="mt-1 text-gray-500 text-xs italic">
                            This helps us prevent spam, thank you.
                        </p>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-900 text-white py-3 rounded-md hover:bg-blue-800 transition flex items-center justify-center gap-2"
                    >
                        Submit{" "}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                        </svg>
                    </button>
                </form>
            </div>
        </section>
    );
};

// Info card sub-component
const InfoCard = ({ icon, title, details }) => (
    <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center border border-gray-200">
        <div className="mb-3">{icon}</div>
        <h4 className="font-semibold text-lg text-blue-900 mb-2">{title}</h4>
        <p className="text-gray-600 text-sm">{details}</p>
    </div>
);

// Input field sub-component
const InputField = ({ label, name, value, onChange, type = "text", error }) => (
    <div>
        <label htmlFor={name} className="block mb-1 font-medium text-gray-700">
            {label}
        </label>
        <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            className={`w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-600 ${error ? "border-red-500" : "border-gray-300"
                }`}
            placeholder={label.replace("*", "")}
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
);

export default ContactSection;
