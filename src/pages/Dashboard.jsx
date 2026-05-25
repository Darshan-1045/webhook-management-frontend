import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Layout from "../components/common/Layout";

import {
  getAllWebhooks,
  triggerWebhook,
  deleteWebhook,
} from "../services/webhookService";

const Dashboard = () => {
  const [webhooks, setWebhooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWebhooks = async () => {
    try {
      const response = await getAllWebhooks();

      setWebhooks(response.webhooks || []);
    } catch (error) {
      console.error(error);

      toast.error("Failed to fetch webhooks");
    } finally {
      setLoading(false);
    }
  };

  const handleTriggerWebhook = async (
    webhookId
  ) => {
    try {
      const response = await triggerWebhook({
        webhookId,
        payload: {
          message: "Test webhook event",
          timestamp: new Date(),
        },
      });

      toast.success(response.message);
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to trigger webhook"
      );
    }
  };

  const handleDeleteWebhook = async (id) => {
    try {
      const response = await deleteWebhook(id);

      toast.success(response.message);

      fetchWebhooks();
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to delete webhook"
      );
    }
  };

  useEffect(() => {
    fetchWebhooks();
  }, []);

  return (
    <Layout>
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
        
        <div>
         <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          Dashboard
        </h1>

          <p className="text-gray-400 mt-2">
            Manage all your webhook endpoints
          </p>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl px-6 py-5 min-w-[220px]">
          <p className="text-gray-400 text-sm">
            Total Webhooks
          </p>

          <h2 className="text-4xl font-bold text-white mt-2">
            {webhooks.length}
          </h2>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-14 text-center">
          <p className="text-xl text-gray-300">
            Loading webhooks...
          </p>
        </div>
      ) : webhooks.length === 0 ? (
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-14 text-center">
          <p className="text-xl text-gray-300">
            No webhooks found
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
          {webhooks.map((webhook) => (
            <div
              key={webhook._id}
              className="bg-[#111827] border border-gray-800 rounded-3xl p-7 hover:border-blue-500/40 transition-all duration-300"
            >
              
              {/* Top */}
              <div className="flex items-start justify-between gap-4">
                
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold text-white">
                    {webhook.name}
                  </h2>

                  <p className="text-gray-400 text-sm mt-3 break-all leading-relaxed">
                    {webhook.url}
                  </p>
                </div>

                <div>
                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                      webhook.isActive
                        ? "bg-green-500/15 text-green-400 border border-green-500/20"
                        : "bg-red-500/15 text-red-400 border border-red-500/20"
                    }`}
                  >
                    {webhook.isActive
                      ? "Active"
                      : "Inactive"}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gray-800 my-6"></div>

              {/* Event */}
              <div>
                <p className="text-gray-500 text-sm">
                  Event Type
                </p>

                <div className="mt-3 inline-flex bg-blue-500/10 border border-blue-500/20 text-blue-400 px-4 py-2 rounded-xl text-sm font-medium">
                  {webhook.eventType}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-8">
                
                <button
                  onClick={() =>
                    handleTriggerWebhook(
                      webhook._id
                    )
                  }
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-all duration-300"
                >
                  Trigger
                </button>

                <button
                  onClick={() =>
                    handleDeleteWebhook(
                      webhook._id
                    )
                  }
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-medium transition-all duration-300"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default Dashboard;