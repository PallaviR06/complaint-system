import React from "react";

const ContactComponent = () => {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        Contact Us
      </h1>

      {/* About Section */}
      <div
        style={{
          background: "#f5f5f5",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2>About Complaint Management System</h2>
        <p>
          Our Complaint Management System allows users to register complaints,
          track their status, and get timely updates. It improves transparency
          and helps authorities resolve issues efficiently.
        </p>
      </div>

      {/* Contact Info */}
      <div
        style={{
          background: "#f5f5f5",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Contact Information</h2>

        <p>
          📞 <strong>Phone:</strong> +91 98765 67899
        </p>

        <p>
          📧 <strong>Email:</strong> support@cms.com
        </p>

        <p>
          📍 <strong>Address:</strong> India
        </p>
      </div>
    </div>
  );
};

export default ContactComponent;
