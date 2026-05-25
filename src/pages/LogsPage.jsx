import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Layout from "../components/common/Layout";

import {
  getAllWebhooks,
  getWebhookLogs,
} from "../services/webhookService";

const LogsPage = () => {
  const [webhooks, setWebhooks] = useState([]);
  const [selectedWebhook, setSelectedWebhook] =
    useState("");

  const [logs, setLogs] = useState([]);

  const fetchWebhooks = async () => {
    try {
      const response = await getAllWebhooks();

      setWebhooks(response.webhooks || []);
    } catch (error) {
      console.error(error);

      toast.error("Failed to fetch webhooks");
    }
  };

  const fetchLogs = async (webhookId) => {
    try {
      const response = await getWebhookLogs(
        webhookId
      );

      setLogs(response.logs || []);
    } catch (error) {
      console.error(error);

      toast.error("Failed to fetch logs");
    }
  };

  useEffect(() => {
    fetchWebhooks();
  }, []);

  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Webhook Logs
      </h1>

      <div className="bg-[#0f172a] border border-slate-800 p-8 rounded-3xl shadow-2xl">
        
        <div className="mb-8">
          <label className="block mb-3 text-gray-300 font-medium">
            Select Webhook
          </label>

          <select
            value={selectedWebhook}
            onChange={(e) => {
              setSelectedWebhook(e.target.value);

              fetchLogs(e.target.value);
            }}
            className="w-full bg-[#111827] border border-slate-700 text-white p-4 rounded-2xl outline-none focus:border-cyan-500"
          >
            <option value="" className="bg-slate-900">
              Select Webhook
            </option>

            {webhooks.map((webhook) => (
              <option
                key={webhook._id}
                value={webhook._id}
                className="bg-slate-900"
              >
                {webhook.name}
              </option>
            ))}
          </select>
        </div>

        {logs.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            No logs found
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {logs.map((log) => (
              <div
                key={log._id}
                className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-white">
                    Status
                  </p>

                  <span
                    className={`px-4 py-1 rounded-full text-sm font-medium ${
                      log.status === "success"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {log.status}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-gray-300 font-medium mb-2">
                    Response
                  </p>

                  <div className="bg-[#0b1120] border border-slate-800 p-4 rounded-xl text-gray-300 break-words">
                    {log.response}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-gray-300 font-medium mb-2">
                    Payload
                  </p>

                  <pre className="bg-[#020617] border border-slate-800 p-4 rounded-xl overflow-auto text-sm text-cyan-300">
                    {JSON.stringify(
                      log.payload,
                      null,
                      2
                    )}
                  </pre>
                </div>

                <p className="mt-5 text-sm text-gray-500">
                  {new Date(
                    log.createdAt
                  ).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default LogsPage;