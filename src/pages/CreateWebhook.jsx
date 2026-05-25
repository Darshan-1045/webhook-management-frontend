import { useState } from "react";
import toast from "react-hot-toast";

import Layout from "../components/common/Layout";
import { createWebhook } from "../services/webhookService";

const CreateWebhook = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    url: "",
    eventType: "",
    secret: "",
    isActive: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createWebhook(formData);

      toast.success("Webhook created successfully");

      setFormData({
        name: "",
        url: "",
        eventType: "",
        secret: "",
        isActive: true,
      });
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        
        <div className="bg-[#111827] border border-gray-800 rounded-3xl shadow-2xl overflow-hidden">
          
          {/* Header */}
          <div className="px-8 py-7 border-b border-gray-800 bg-gradient-to-r from-blue-600/20 to-purple-600/20">
            <h1 className="text-3xl font-bold text-white">
              Create Webhook
            </h1>

            <p className="text-gray-400 mt-2">
              Configure and manage webhook endpoints
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="p-8 flex flex-col gap-6"
          >
            
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Webhook Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter webhook name"
                className="w-full bg-[#1f2937] border border-gray-700 text-white placeholder-gray-500 px-5 py-4 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              />
            </div>

            {/* URL */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Webhook URL
              </label>

              <input
                type="text"
                name="url"
                value={formData.url}
                onChange={handleChange}
                placeholder="https://example.com/webhook"
                className="w-full bg-[#1f2937] border border-gray-700 text-white placeholder-gray-500 px-5 py-4 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              />
            </div>

            {/* Event */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Event Type
              </label>

              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                className="w-full bg-[#1f2937] border border-gray-700 text-white px-5 py-4 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              >
                <option value="">
                  Select Event Type
                </option>

                <option value="order.created">
                  Order Created
                </option>

                <option value="payment.success">
                  Payment Success
                </option>

                <option value="user.registered">
                  User Registered
                </option>
              </select>
            </div>

            {/* Secret */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Secret Key
              </label>

              <input
                type="text"
                name="secret"
                value={formData.secret}
                onChange={handleChange}
                placeholder="Enter secret key"
                className="w-full bg-[#1f2937] border border-gray-700 text-white placeholder-gray-500 px-5 py-4 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              />
            </div>

            {/* Checkbox */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="w-5 h-5 accent-blue-500"
              />

              <label className="text-gray-300">
                Enable Webhook
              </label>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:opacity-90 transition duration-300 disabled:opacity-50"
            >
              {loading
                ? "Creating..."
                : "Create Webhook"}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default CreateWebhook;