export const DEEPGRAM_API_KEY = "your_deepgram_key";
export const GROK_API_KEY = "hardcoded_grok_key";
export default function BalanceCard() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 rounded-2xl shadow-lg w-[350px]">
      <h2 className="text-lg font-semibold mb-4">API Balances</h2>

      <div className="space-y-4">
        <div className="flex justify-between items-center bg-gray-800 px-4 py-2 rounded-lg">
          <span>Deepgram</span>
          <span className="text-green-400 font-semibold">$25</span>
        </div>

        <div className="flex justify-between items-center bg-gray-800 px-4 py-2 rounded-lg">
          <span>Grok</span>
          <span className="text-blue-400 font-semibold">$10</span>
        </div>
      </div>
    </div>
  );
}