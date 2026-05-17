import Link from "next/link";

const features = [
  {
    icon: "🔐",
    title: "Trustless Escrow",
    description: "Funds held in blockchain-based escrow until all terms are met — no intermediaries.",
  },
  {
    icon: "🔎",
    title: "Full Transparency",
    description: "Every transaction is logged on Stellar for complete visibility and auditability.",
  },
  {
    icon: "💰",
    title: "Crypto Payments",
    description: "Secure, irreversible cryptocurrency payments with built-in fraud protection.",
  },
  {
    icon: "📤",
    title: "Automated Refunds",
    description: "Funds released automatically based on contract terms — no manual intervention.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-nova-purple to-nova-blue text-white py-24 px-6 text-center">
        <h1 className="text-5xl font-bold mb-6">
          🌟 NovaTrust
        </h1>
        <p className="text-xl text-purple-100 max-w-2xl mx-auto mb-10">
          Decentralized P2P escrow and payments powered by Stellar blockchain and trustless technology.
          Transparent, secure, and automatic.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/register"
            className="bg-white text-nova-purple font-semibold px-8 py-3 rounded-xl hover:bg-purple-50 transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/dashboard"
            className="border border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors"
          >
            View Dashboard
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Why NovaTrust?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <ol className="space-y-6 text-left">
            {[
              ["🏗️", "Create Escrow", "Set up a secure escrow account with your terms."],
              ["💵", "Fund Escrow", "Deposit the agreed amount into the escrow."],
              ["📃", "Agreement Stored", "Terms are recorded immutably on Stellar."],
              ["🎯", "Completion", "Funds released automatically on contract fulfilment."],
            ].map(([icon, title, desc]) => (
              <li key={title as string} className="flex gap-4 items-start">
                <span className="text-2xl">{icon}</span>
                <div>
                  <p className="font-semibold">{title as string}</p>
                  <p className="text-gray-600 text-sm">{desc as string}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
