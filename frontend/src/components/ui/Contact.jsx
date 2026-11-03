import { useState } from "react";
import { toast } from "react-toastify";
import { contactUs } from "../../api/contactApi/contactApi";


function Contact() {
const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const customer = {
      name: formData.get("name").trim(),
      phone: formData.get("number").trim(),
      email: formData.get("email").trim(),
      message: formData.get("message").trim(),
    };

    try {
      setLoading(true);

      const response = await contactUs(customer);

      toast.success(
        response.message || "Your query has been submitted successfully!"
      );

      form.reset();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contactOur"
      className="flex flex-col gap-12 px-5 py-16 sm:px-8 lg:flex-row lg:items-stretch lg:gap-12 lg:px-16 lg:py-20"
    >
      {/* Left: Contact information */}
      <div className="flex flex-col lg:w-1/2">
        <div className="flex flex-col gap-5">
          <span className="font-body text-sm font-bold tracking-widest text-[#EB6D2F]">
            CONTACTS
          </span>

          <h2 className="font-heading text-3xl font-bold text-[#5A3733] sm:text-4xl">
            CONTACT US ANYTIME
           
          </h2>

          <p className="font-body text-base leading-7 text-[#725550]">
            Feel free to contact us for any inquiries or commercial offers:
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-9 sm:mt-12 sm:gap-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
            <h3 className="w-28 shrink-0 font-heading text-xl font-bold text-[#5A3733]">
              Address
            </h3>
            <p className="font-body text-base leading-7 text-[#725550]">
              North Nazimabad, Nagan Road
              <br />
              ALNAHAL Karachi
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
            <h3 className="w-28 shrink-0 font-heading text-xl font-bold text-[#5A3733]">
              Hours
            </h3>
            <p className="font-body text-base leading-7 text-[#725550]">
              Monday - Saturday: 11 AM - 9 PM
              <br />
              Sunday: 11 AM - 7 PM
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
            <h3 className="w-28 shrink-0 font-heading text-xl font-bold text-[#5A3733]">
              Contacts
            </h3>
            <p className="font-body text-base leading-7 text-[#725550]">
              +92 333 3349707
              <br />
              alnahal@gmail.com
            </p>
          </div>
        </div>
      </div>

      {/* Right: Contact form */}
      <div className="flex w-full flex-col items-center justify-center rounded-sm bg-white shadow-[0_4px_15px_rgba(0,0,0,0.1)] lg:w-1/2">
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col items-center gap-6 px-5 py-10 sm:px-8 sm:py-12"
        >
          <input
            type="text"
            name="name"
            required
            placeholder="Enter your full name*"
            className="h-11 w-full max-w-[350px] rounded-sm border-none bg-[#F9F4F0] pl-5 font-heading text-base text-[#5A3733] placeholder:text-[#AA9B8F] focus:outline-2 focus:outline-[#EB6D2F]"
          />

          <input
            type="tel"
            name="number"
            required
            placeholder="Enter your phone number*"
            className="h-11 w-full max-w-[350px] rounded-sm border-none bg-[#F9F4F0] pl-5 font-heading text-base text-[#5A3733] placeholder:text-[#AA9B8F] focus:outline-2 focus:outline-[#EB6D2F]"
          />

          <input
            type="email"
            name="email"
            required
            placeholder="Enter your email*"
            className="h-11 w-full max-w-[350px] rounded-sm border-none bg-[#F9F4F0] pl-5 font-heading text-base text-[#5A3733] placeholder:text-[#AA9B8F] focus:outline-2 focus:outline-[#EB6D2F]"
          />

          <textarea
            name="message"
            placeholder="Type your message"
            rows={5}
            className="w-full max-w-[350px] resize-y rounded-sm border-none bg-[#F9F4F0] px-5 py-4 font-heading text-base text-[#725550] placeholder:text-[#AA9B8F] focus:outline-2 focus:outline-[#EB6D2F]"
          />

           <button
            type="submit"
             disabled={loading}
            className="cursor-pointer mt-4 h-11 w-full max-w-[350px] rounded-sm bg-[#EB6D2F] font-heading text-lg font-bold text-white transition-colors duration-200 hover:bg-[#EDAC1D]"
         
          >  {loading ? "Submitting..." : "Request a Quote"}
          
          </button> 
      

        </form>
      </div>
    </section>
  );
}

export default Contact;