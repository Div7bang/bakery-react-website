import { useState } from "react";

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            alert("Please fill all fields");
            return;
        }

        setSuccess(true);

        // Clear form
        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <div className="container mt-5 mb-5">

            {/* Heading */}
            <div className="text-center mb-4">
                <p className="text-warning fw-bold">// CONTACT US</p>
                <h1 className="fw-bold">If You Have Any Query,<br />Please Contact Us</h1>
                <p className="text-muted mt-3">
                    The contact form is currently active. Fill the form below and send us your message.
                </p>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit}>

                <div className="row">

                    {/* Name */}
                    <div className="col-md-6 mb-3">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="form-control p-3"
                            placeholder="Your Name"
                        />
                    </div>

                    {/* Email */}
                    <div className="col-md-6 mb-3">
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-control p-3"
                            placeholder="Your Email"
                        />
                    </div>

                </div>

                {/* Subject */}
                <div className="mb-3">
                    <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="form-control p-3"
                        placeholder="Subject"
                    />
                </div>

                {/* Message */}
                <div className="mb-3">
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className="form-control p-3"
                        rows="5"
                        placeholder="Message"
                    ></textarea>
                </div>

                {/* Send Button */}
                <div className="text-center">
                    <button type="submit" className="btn btn-warning px-5 py-2 fw-bold">
                        Send Message
                    </button>
                </div>

                {/* Success Message */}
                {success && (
                    <div className="alert alert-success mt-4 text-center">
                        Your message has been sent successfully!
                    </div>
                )}

            </form>

        </div>
    );
}

export default Contact;