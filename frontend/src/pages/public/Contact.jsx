import { useState } from "react";
import { createContactMessage } from "../../api/contactApi";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setSuccessMessage("");
      setError("");

      await createContactMessage(formData);

      setSuccessMessage(
        "Your message has been sent successfully. CraftNest will contact you soon."
      );

      setFormData(initialForm);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while sending your message."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <section className="container-custom py-12 md:py-16">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Contact CraftNest
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-text-dark md:text-5xl">
            We would love to hear from you
          </h1>

          <p className="mt-4 leading-7 text-text-muted">
            Have a question about handmade products, custom gifts, delivery, or
            your order? Send us a message and we will respond as soon as
            possible.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <form onSubmit={handleSubmit} className="card-soft p-6 md:p-8">
            <h2 className="text-2xl font-bold text-text-dark">
              Send a Message
            </h2>

            {successMessage && (
              <div className="mt-5 rounded-2xl border border-success bg-green-50 p-4 text-sm font-semibold text-success">
                {successMessage}
              </div>
            )}

            {error && (
              <div className="mt-5 rounded-2xl border border-danger bg-red-50 p-4 text-sm font-semibold text-danger">
                {error}
              </div>
            )}

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-text-dark">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-text-dark">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="example@email.com"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-text-dark">
                  Phone
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="03001234567"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-text-dark">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="input-field resize-none"
                  placeholder="Write your message here..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending Message..." : "Send Message"}
            </button>
          </form>

          <aside className="grid gap-5">
            <div className="card-soft p-6">
              <h3 className="text-2xl font-bold text-text-dark">
                Store Support
              </h3>
              <p className="mt-3 leading-7 text-text-muted">
                CraftNest supports customers with order questions, custom gift
                requests, handmade product details, and delivery information.
              </p>
            </div>

            <div className="card-soft p-6">
              <h3 className="text-2xl font-bold text-text-dark">
                Contact Details
              </h3>

              <div className="mt-4 grid gap-3 text-sm font-semibold text-text-muted">
                <p>Email: support@craftnest.com</p>
                <p>Phone: 0300-1234567</p>
                <p>Location: Gujrat, Pakistan</p>
                <p>Payment: Cash on Delivery</p>
              </div>
            </div>

            <div className="card-soft bg-muted-surface p-6">
              <h3 className="text-2xl font-bold text-text-dark">
                Handmade Promise
              </h3>
              <p className="mt-3 leading-7 text-text-muted">
                Every product is presented with care, honest details, and a warm
                handmade shopping experience.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}