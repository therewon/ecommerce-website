import React from 'react'

const ContactPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-center mb-12">Contact Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Get in touch</h2>
          <p className="text-gray-600">
            We'd love to hear from you! Fill out the form or reach us via email or social media.
          </p>

          <div className="space-y-2 text-gray-700">
            <div><a href='mailto:ravan.mammadli@outlook.com'><strong>Email:</strong> ravan.mammadli@outlook.com</a></div>
            <div><a href='tel:+994516676067'><strong>Phone:</strong> +994 51 667 67</a></div>
            <p><strong>Address:</strong> Baku, Azerbaijan</p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mt-4">
            <a href="https://www.instagram.com/rvnmmdl" className="hover:text-blue-600 transition">Instagram</a>
            <a href="https://www.linkedin.com/in/ravan-mammadli-0b24a8251/" className="hover:text-blue-600 transition">LinkedIn</a>
            <a href="https://github.com/therewon" className="hover:text-blue-600 transition">GitHub</a>
          </div>
        </div>

        {/* Contact Form */}
        <form className="space-y-4">
          <div>
            <label className="block mb-1 font-medium" htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your Email"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium" htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your Message"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}

export default ContactPage
