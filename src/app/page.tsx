"use client";

import React, { useState } from "react";

/**
 * High-fidelity frontend inspired by RECC.
 * - Unique assets/text (no direct copy).
 * - Similar layout, palette and UX.
 *
 * To integrate with real Solana wallets later:
 * - install @solana/wallet-adapter packages and replace the mock connect logic.
 */

/* -----------------------
   Basic design tokens
   ----------------------- */
const GRADIENT_START = "bg-gradient-to-r from-[#5b21b6] to-[#2563eb]"; // purple -> blue
const ACCENT = "text-[#7c3aed]"; // accent purple

/* -----------------------
   Tiny UI primitives
   ----------------------- */
const Button = ({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) => (
  <button
    onClick={onClick}
    className={
      "px-4 py-2 rounded-lg font-medium shadow-sm transition disabled:opacity-60 " +
      "bg-[#6d28d9] hover:bg-[#5b21b6] text-white " +
      className
    }
  >
    {children}
  </button>
);

const Card = ({ children, className = "" }: any) => (
  <div
    className={
      "bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 " +
      className
    }
  >
    {children}
  </div>
);

/* -----------------------
   Demo data
   ----------------------- */
type PropItem = {
  id: number;
  title: string;
  subtitle: string;
  priceUSD: number;
  tokenPriceUSD: number;
  yieldPct: number;
  image: string;
  description: string;
};

const DEMO_PROPERTIES: PropItem[] = [
  {
    id: 1,
    title: "Logistics Warehouse, Astana",
    subtitle: "Modern 3,200 m² logistics hub",
    priceUSD: 350_000,
    tokenPriceUSD: 25,
    yieldPct: 7.2,
    image: "https://i.pinimg.com/1200x/b8/37/6d/b8376d59ac7abff5d83fd602b41b6212.jpg",
    description:
      "Secure, temperature-controlled warehouse near main transport artery. Long-term contracts with logistics operators.",
  },
  {
    id: 2,
    title: "Downtown Office Park",
    subtitle: "Mixed-use office floors",
    priceUSD: 480_000,
    tokenPriceUSD: 50,
    yieldPct: 6.5,
    image: "https://i.pinimg.com/1200x/71/1b/4d/711b4d5a246f35f983193fd0f87ed5d8.jpg",
    description:
      "Premium office space with A/V-ready conference rooms and dedicated parking. Tenants include SMEs and regional HQs.",
  },
  {
    id: 3,
    title: "Retail Strip Center",
    subtitle: "High foot-traffic retail units",
    priceUSD: 210_000,
    tokenPriceUSD: 20,
    yieldPct: 8.1,
    image: "https://i.pinimg.com/1200x/26/b5/2b/26b52b70b001c74fcf3d6ae26aeb899d.jpg",
    description:
      "Retail spaces anchored by a grocery store and service outlets; stable rental history and foot traffic.",
  },
];

/* -----------------------
   Page component
   ----------------------- */
export default function Page() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<PropItem | null>(null);
  const [owned, setOwned] = useState<Record<number, number>>({}); // propId -> tokens owned (demo)
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [showPortfolio, setShowPortfolio] = useState(false);

  function mockConnectWallet() {
    // Replace this routine with real wallet-adapter integration later.
    setWalletConnected(true);
    setWalletAddress("5Gx...DEMO"); // mock
  }

  function mockDisconnect() {
    setWalletConnected(false);
    setWalletAddress(null);
  }

  function investDemo(prop: PropItem) {
    // Demo flow: buy 10 tokens
    const buy = 10;
    setOwned((prev) => ({ ...prev, [prop.id]: (prev[prop.id] || 0) + buy }));
    setSelected(prop);
    alert(
      `Demo purchase: ${buy} tokens of "${prop.title}". In production this will create an on-chain tx.`
    );
  }

  const filtered = DEMO_PROPERTIES.filter((p) =>
    (p.title + p.subtitle + p.description).toLowerCase().includes(query.toLowerCase())
  );

  const totalTokens = Object.values(owned).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-md p-2" style={{ background: "linear-gradient(90deg, #7c3aed, #2563eb)" }}>
              <strong className="text-white">CRETOS</strong>
            </div>
            <nav className="hidden md:flex gap-6 text-sm font-medium">
              <a className="hover:text-[#5b21b6]" href="#">Marketplace</a>
              <a className="hover:text-[#5b21b6]" href="#">How it works</a>
              <a className="hover:text-[#5b21b6]" href="#">Docs</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col text-right mr-2">
              <span className="text-xs text-gray-500">Portfolio</span>
              <span className="text-sm font-semibold">{totalTokens} tokens</span>
            </div>

            {!walletConnected ? (
              <Button onClick={mockConnectWallet}>Connect Wallet</Button>
            ) : (
              <div className="flex items-center gap-3">
                <div className="text-sm text-gray-600">{walletAddress}</div>
                <Button onClick={mockDisconnect} className="bg-gray-800 hover:bg-gray-900">
                  Disconnect
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className={`${GRADIENT_START} text-white py-20`}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Tokenized Commercial Real Estate — Astana
          </h1>
          <p className="max-w-3xl mx-auto text-lg opacity-90 mb-8">
            Invest in warehouse, office and retail assets. Low fees, instant settlement (Solana).
          </p>

          <div className="max-w-2xl mx-auto flex gap-2 items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search warehouses, offices, retail..."
              className="flex-1 rounded-l-lg px-4 py-3 outline-none border border-white/30 bg-white/20 placeholder-white"
            />
            <button
              className="px-4 py-3 rounded-r-lg bg-white text-[#2563eb] font-semibold"
              onClick={() => {}}
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: filters + portfolio summary */}
        <aside className="hidden lg:block">
          <div className="mb-6">
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-2">Portfolio</h3>
              <p className="text-sm text-gray-500 mb-4">
                Quick snapshot of tokens you own (demo).
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-400">Total tokens</div>
                  <div className="text-xl font-bold">{totalTokens}</div>
                </div>
                <Button onClick={() => setShowPortfolio(true)}>View</Button>
              </div>
            </Card>
          </div>

          <div>
            <Card className="p-4">
              <h4 className="text-md font-semibold mb-2">Filters</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span>Warehouse</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span>Office</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span>Retail</span>
                </label>
              </div>
            </Card>
          </div>
        </aside>

        {/* Center: property grid */}
        <section className="lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Featured Assets</h2>
            <div className="text-sm text-gray-500">Showing {filtered.length} properties</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((p) => (
              <Card key={p.id} className="relative">
                <div className="h-44 w-full overflow-hidden">
                  <img
                    src={`${p.image}?auto=format&fit=crop&w=1200&q=70`}
                    alt={p.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">{p.title}</h3>
                      <p className="text-sm text-gray-500">{p.subtitle}</p>
                      <div className="mt-2 text-sm text-gray-700">
                        Token price <span className="font-semibold">${p.tokenPriceUSD}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm text-gray-500">Est. yield</div>
                      <div className="text-green-600 font-semibold">{p.yieldPct}%</div>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <Button onClick={() => setSelected(p)}>View</Button>
                    <button
                      onClick={() => investDemo(p)}
                      className="px-4 py-2 rounded-lg border border-[#6d28d9] text-[#6d28d9] hover:bg-[#6d28d9]/10 transition"
                    >
                      Invest ×10
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between gap-4">
          <div>
            <strong className="block text-lg">CRETOS</strong>
            <div className="text-sm text-gray-600">Commercial RE tokenization on Solana — Astana focus</div>
          </div>

          <div className="flex gap-6 text-sm text-gray-600">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>

      {/* Modal / Drawer for selected property */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-xl">
            <div className="p-6">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-2xl font-bold">{selected.title}</h3>
                  <p className="text-sm text-gray-500">{selected.subtitle}</p>
                </div>
                <div>
                  <button className="text-gray-500" onClick={() => setSelected(null)}>
                    Close
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <img
                    src={`${selected.image}?auto=format&fit=crop&w=1200&q=70`}
                    className="rounded-lg w-full h-64 object-cover"
                  />
                  <p className="mt-4 text-gray-700">{selected.description}</p>
                </div>

                <aside className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500">Price</div>
                  <div className="font-semibold text-lg">${selected.priceUSD.toLocaleString()}</div>

                  <div className="mt-4">
                    <div className="text-sm text-gray-500">Token price</div>
                    <div className="font-semibold">${selected.tokenPriceUSD}</div>
                  </div>

                  <div className="mt-6">
                    <Button onClick={() => investDemo(selected)}>Buy 10 tokens</Button>
                    <div className="text-xs text-gray-500 mt-2">Demo flow: wallet txn omitted</div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
