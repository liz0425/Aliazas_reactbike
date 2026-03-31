import { Mail, Phone } from "lucide-react";
import React from "react";

const Contact = () => {
  return (
    <div className="bg-white text-center py-20">
      <h1 className="text-2xl font-bold">Contact Us</h1>
      <p className="flex items-center justify-center gap-2 mt-4">
        <Mail />
        contact@bikezone.com
      </p>
      <p className="flex items-center justify-center gap-2 mt-4">
        <Phone />
        +63 912 345 6789
      </p>
    </div>
  );
};

export default Contact;
