/* cyber — data + copy for the shared dashboard engine. Quantitative fields refreshed 2026-12-21 via scripts/refresh_data.py; radar scores & ROIC/FCF estimates are curated. */
window.CONFIG = {
  "meta": {
    "title": "Cybersecurity — 3-Year Comparison",
    "hero": "<div class=\"eyebrow reveal\">Equity comparison · 3-year horizon · cybersecurity value chain</div>\n    <h1 class=\"reveal\" style=\"--d:.06s\">The whole <span class=\"lede\">cyber security</span><br>value chain,<br><span class=\"tnum\">11</span> names deep.</h1>\n    <p class=\"reveal\" style=\"--d:.16s\">From the consolidating security platforms, through cloud and zero-trust (SASE), identity, detection and SIEM,\n       out to exposure management and consumer safety. A secular-growth software theme sharpened by AI-driven threats, graded on\n       returns vs. cost of capital, moat direction, balance-sheet resilience and what today's price assumes.</p>\n    <div class=\"statrow reveal\" style=\"--d:.24s\">\n      <div class=\"stat\"><div class=\"sv\" data-count=\"11\">0</div><div class=\"sl\">Companies</div></div>\n      <div class=\"stat\"><div class=\"sv\" data-count=\"5\">0</div><div class=\"sl\">Chain layers</div></div>\n      <div class=\"stat\"><div class=\"sv\" data-count=\"1\">0</div><div class=\"sl\">Currencies</div></div>\n      <div class=\"stat\"><div class=\"sv\" data-count=\"6\">0</div><div class=\"sl\">Lenses &amp; views</div></div>\n    </div>\n    <div class=\"meta reveal\" style=\"--d:.3s\">\n      <span><b>Prices &amp; caps</b> as of 21 Dec 2026 (point-in-time)</span>\n      <span><b>Source</b> public market data / SEC filings</span>\n      <span><b>Derived &amp; score fields</b> estimates</span>\n    </div>\n    <div class=\"scrollcue reveal\" style=\"--d:.38s\">Scroll to explore <span class=\"arr\">&#8595;</span></div>\n    <div class=\"flag\" id=\"tickerflag\">\n      <b>Accuracy note -</b> price, market cap, P/E and revenue/growth are from public market data and filings <b>as of ~10 Jun 2026</b>\n      and drift as prices move. ROIC, FCF and the 0-10 radar scores are derived estimates. Several high-growth names (CrowdStrike,\n      Zscaler, Cloudflare) are GAAP-unprofitable with heavy stock-based comp - toggle the SBC-adjusted basis and read FCF margin\n      over GAAP P/E. CyberArk has been excluded (acquired by Palo Alto Networks). CrowdStrike splits 4-for-1 on 2 Jul 2026.</div>",
    "footer": "<b>Sources &amp; method.</b> Prices, market caps, P/E and revenue/growth are from public market data and SEC filings <b>as of ~10 Jun 2026</b> and are point-in-time. ROIC, ROE, FCF margin/conversion, EV/EBITDA, net-debt and the 0-10 radar scores are the author's estimates and normalizations. Many security names are GAAP-unprofitable while strongly FCF-positive, so judge them on FCF margin and the SBC-adjusted basis rather than GAAP P/E. CyberArk is excluded (acquired by Palo Alto Networks). Reverse-DCF uses a 10-year FCF-to-equity model.<br><br><b>Verify live before acting.</b> Not investment advice; the author is not a financial adviser.",
    "captions": {
      "radar": "A firewall maker and a cloud zero-trust vendor can score similarly for opposite reasons.",
      "heatmap": "<span class=\"dec\">Decision it helps make:</span> the full grid, color-graded best&#8594;worst (green = best). Click a column to sort. Headline ratios sourced ~10 Jun 2026; ROIC/FCF rows are estimates. SBC is large for the high-growth names - the SBC-adjusted basis matters, and several show n/m GAAP P/E, so read FCF margin instead.",
      "market": "<span class=\"dec\">Decision it helps make:</span> who actually <em>owns</em> their slice of the chain. Bars show approximate global share <b>within each company's served market</b> - grouped by layer, so a leader (endpoint, firewalls) reads differently from a contested field (cloud security, exposure). The denominator is labelled per bar; estimates."
    },
    "naText": "n/a — outside a single served market"
  },
  "layers": [
    {
      "k": "platform",
      "label": "Platforms",
      "c": "#C0392B"
    },
    {
      "k": "cloud",
      "label": "Cloud & SASE",
      "c": "#1B6CA8"
    },
    {
      "k": "identity",
      "label": "Identity",
      "c": "#8E5DA8"
    },
    {
      "k": "detect",
      "label": "Detection & SIEM",
      "c": "#1E8E6B"
    },
    {
      "k": "exposure",
      "label": "Exposure & consumer",
      "c": "#C9742B"
    }
  ],
  "data": [
    {
      "tk": "PANW",
      "nm": "Palo Alto Networks",
      "bz": "Security platform (all-domain)",
      "color": "#FA582D",
      "layer": "platform",
      "share": {
        "pct": 20,
        "rank": "#1",
        "conf": "high",
        "market": "enterprise network security"
      },
      "price": 487.45,
      "mcap": 400.2,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "The platformization leader; closed the $25B CyberArk identity deal (Feb 2026) plus Chronosphere, pushing FY26 revenue to ~$11.4B (+24%; Q3 +31% incl M&amp;A). GAAP loss on deal costs; ~38% adjusted FCF margin. Now ~72x fwd P/E, ~19x EV/Sales.",
      "bull": "Platform-consolidation scale + identity via CyberArk; ~38% FCF margin, ~$8B NGS ARR.",
      "bear": "Rich ~72x fwd multiple; CyberArk integration/dilution drag; net cash erased; organic growth lower-teens.",
      "r": {
        "val": 3,
        "growth": 8,
        "roic": 7,
        "moat": 9,
        "fcf": 9,
        "bs": 8,
        "scal": 9
      },
      "m": {
        "peTTM": 812.4,
        "peFwd": 98.9,
        "pegFwd": 3.5,
        "evEbitda": 246.1,
        "evSales": 32.1,
        "pfcf": 50,
        "fcfYield": 1.9,
        "revCagrHist": 39.2,
        "epsCagrFwd": 18,
        "gross": 69.0,
        "op": 4.9,
        "net": 3.7,
        "roic": 4,
        "roe": 2.4,
        "fcfMargin": 37,
        "fcfConv": 110,
        "sbc": 8,
        "netDebtEbitda": 0.2,
        "intCov": 99
      },
      "d": {
        "revPS": 15.88,
        "netCashPS": -1,
        "fcfM": 0.38
      }
    },
    {
      "tk": "CRWD",
      "nm": "CrowdStrike",
      "bz": "Endpoint + cloud (Falcon)",
      "color": "#E01F3D",
      "layer": "platform",
      "share": {
        "pct": 25,
        "rank": "#1",
        "conf": "high",
        "market": "modern endpoint protection"
      },
      "price": 255.14,
      "mcap": 262.95,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "The cloud-native endpoint leader; Q1 FY27 revenue $1.39B (+26%), ARR ~$5.5B (+24%), record $256M net-new ARR. Non-GAAP op margin ~24%, net cash ~$3.7B. 4-for-1 split effective Jul 2 2026. Premium ~106x fwd P/E, 30x EV/Sales.",
      "bull": "Category-defining single-agent platform; module attach, ~81% non-GAAP gross margin, ~34% FCF.",
      "bear": "GAAP breakeven; ~106x fwd P/E and 30x EV/Sales leave no room; 2024-outage overhang.",
      "r": {
        "val": 2,
        "growth": 10,
        "roic": 6,
        "moat": 9,
        "fcf": 9,
        "bs": 9,
        "scal": 10
      },
      "m": {
        "peTTM": 999,
        "peFwd": 153.7,
        "pegFwd": 4,
        "evEbitda": 80,
        "evSales": 45.0,
        "pfcf": 80,
        "fcfYield": 0.6,
        "revCagrHist": 28.3,
        "epsCagrFwd": 25,
        "gross": 75.4,
        "op": -1.3,
        "net": 1.7,
        "roic": 8,
        "roe": 2.3,
        "fcfMargin": 30,
        "fcfConv": 120,
        "sbc": 9,
        "netDebtEbitda": -1,
        "intCov": 99
      },
      "d": {
        "revPS": 5.65,
        "netCashPS": 15,
        "fcfM": 0.34
      }
    },
    {
      "tk": "FTNT",
      "nm": "Fortinet",
      "bz": "Network security (firewall ASIC)",
      "color": "#EE3124",
      "layer": "platform",
      "share": {
        "pct": 18,
        "rank": "#2",
        "conf": "high",
        "market": "network firewall appliances"
      },
      "price": 189.82,
      "mcap": 139.46,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "The margin-and-cash king of firewalls; proprietary ASICs underpin an ~80% gross margin and ~36% non-GAAP op margin. Q1 2026 revenue $1.85B (+20%), product +41%, billings +31%; raised FY26 guide to $7.71-7.87B. Net cash ~$2.1B; ~29x fwd P/E.",
      "bull": "ASIC cost moat; ~80% gross, ~36% op margin, record FCF, ~23% ROIC, net cash.",
      "bear": "~29x fwd vs lower-teens-to-20% growth; consensus targets sit below market price; hardware cyclicality.",
      "r": {
        "val": 5,
        "growth": 7,
        "roic": 10,
        "moat": 8,
        "fcf": 10,
        "bs": 9,
        "scal": 8
      },
      "m": {
        "peTTM": 62.0,
        "peFwd": 48.6,
        "pegFwd": 1.8,
        "evEbitda": 49.1,
        "evSales": 17.2,
        "pfcf": 30,
        "fcfYield": 3,
        "revCagrHist": 20.5,
        "epsCagrFwd": 16,
        "gross": 79.8,
        "op": 32.9,
        "net": 29.0,
        "roic": 22,
        "roe": 153.1,
        "fcfMargin": 32,
        "fcfConv": 110,
        "sbc": 4,
        "netDebtEbitda": -1,
        "intCov": 999
      },
      "d": {
        "revPS": 10.69,
        "netCashPS": 2.8,
        "fcfM": 0.32
      }
    },
    {
      "tk": "ZS",
      "nm": "Zscaler",
      "bz": "Cloud security / SASE (ZTNA)",
      "color": "#0075C9",
      "layer": "cloud",
      "share": {
        "pct": 25,
        "rank": "#1",
        "conf": "high",
        "market": "secure web gateway / ZTNA"
      },
      "price": 284.45,
      "mcap": 46.69,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "The zero-trust cloud-proxy pioneer; Q3 FY26 revenue $850M (+25%), ARR $3.5B, record ~23% non-GAAP op margin. Shares fell ~32% in May on abrupt sales-leader exits, a cut to ~23% FCF-margin guide and soft FY27 ARR outlook (16-17%). GAAP-unprofitable.",
      "bull": "Zero-trust secular shift; high retention, ~23% non-GAAP op margin, net cash.",
      "bear": "GAAP loss-making; decelerating FY27 ARR (16-17%); leadership exits; still ~15x EV/sales.",
      "r": {
        "val": 2,
        "growth": 8,
        "roic": 5,
        "moat": 8,
        "fcf": 8,
        "bs": 8,
        "scal": 9
      },
      "m": {
        "peTTM": 999,
        "peFwd": 50.0,
        "pegFwd": 2,
        "evEbitda": 55,
        "evSales": 12.7,
        "pfcf": 40,
        "fcfYield": 1.8,
        "revCagrHist": 20.5,
        "epsCagrFwd": 18,
        "gross": 77.0,
        "op": -2.9,
        "net": -2.2,
        "roic": 6,
        "roe": -3.3,
        "fcfMargin": 25,
        "fcfConv": 120,
        "sbc": 18,
        "netDebtEbitda": -1,
        "intCov": 99
      },
      "d": {
        "revPS": 21.78,
        "netCashPS": 11,
        "fcfM": 0.23
      }
    },
    {
      "tk": "NET",
      "nm": "Cloudflare",
      "bz": "Edge network + security",
      "color": "#F38020",
      "layer": "cloud",
      "share": {
        "pct": 15,
        "rank": "#2",
        "conf": "medium",
        "market": "edge network & application security"
      },
      "price": 374.83,
      "mcap": 134.34,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "The programmable edge - security, performance and AI inference at the network layer; Q1 2026 revenue $640M (+34%), FY26 guide ~30%. Announced a ~20% workforce reduction alongside the print. GAAP-unprofitable, ~13% FCF margin, ~34x EV/Sales - among the richest multiples in software.",
      "bull": "Vast edge footprint plus AI-inference optionality; ~34% growth, broad product surface.",
      "bear": "~34x EV/Sales, thin GAAP profitability and a 20% layoff signal margin pressure.",
      "r": {
        "val": 1,
        "growth": 10,
        "roic": 4,
        "moat": 7,
        "fcf": 7,
        "bs": 8,
        "scal": 10
      },
      "m": {
        "peTTM": 999,
        "peFwd": 193.1,
        "pegFwd": 5,
        "evEbitda": 90,
        "evSales": 49.0,
        "pfcf": 90,
        "fcfYield": 0.4,
        "revCagrHist": 39.2,
        "epsCagrFwd": 30,
        "gross": 71.9,
        "op": -7.9,
        "net": -8.7,
        "roic": 5,
        "roe": -17.0,
        "fcfMargin": 12,
        "fcfConv": 110,
        "sbc": 12,
        "netDebtEbitda": -0.3,
        "intCov": 99
      },
      "d": {
        "revPS": 7.73,
        "netCashPS": 1.8,
        "fcfM": 0.13
      }
    },
    {
      "tk": "OKTA",
      "nm": "Okta",
      "bz": "Workforce & customer identity",
      "color": "#00297A",
      "layer": "identity",
      "share": {
        "pct": 20,
        "rank": "#2",
        "conf": "medium",
        "market": "workforce identity & access mgmt"
      },
      "price": 223.88,
      "mcap": 39.17,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "The independent identity platform; Q1 FY27 revenue $765M (+11%), FY guide ~$3.2B. Now GAAP-profitable with ~30% FCF margin and ~$2.6B cash; the $350M 2026 convert matured/retired Jun 2026. A security-reinvestment turnaround at ~6x EV/Sales.",
      "bull": "Identity-as-control-plane tailwind; GAAP-profitable, ~30% FCF margin, ~4.6% FCF yield, net cash.",
      "bear": "Growth decelerated to ~11%; Microsoft Entra competition; trust rebuild ongoing.",
      "r": {
        "val": 6,
        "growth": 6,
        "roic": 4,
        "moat": 7,
        "fcf": 7,
        "bs": 8,
        "scal": 8
      },
      "m": {
        "peTTM": 99.9,
        "peFwd": 51.1,
        "pegFwd": 2.6,
        "evEbitda": 94.3,
        "evSales": 11.7,
        "pfcf": 22,
        "fcfYield": 4.6,
        "revCagrHist": 12.4,
        "epsCagrFwd": 12,
        "gross": 78.9,
        "op": 10.0,
        "net": 11.8,
        "roic": 6,
        "roe": 5.4,
        "fcfMargin": 25,
        "fcfConv": 110,
        "sbc": 14,
        "netDebtEbitda": -1,
        "intCov": 99
      },
      "d": {
        "revPS": 18.02,
        "netCashPS": 11,
        "fcfM": 0.3
      }
    },
    {
      "tk": "S",
      "nm": "SentinelOne",
      "bz": "Autonomous endpoint + AI SecOps",
      "color": "#6B2F91",
      "layer": "detect",
      "share": {
        "pct": 8,
        "rank": "#3",
        "conf": "medium",
        "market": "modern endpoint protection"
      },
      "price": 34.01,
      "mcap": 11.8,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "The AI-native challenger to CrowdStrike; Q1 FY27 revenue $277M (+21%), ARR $1.16B (+23%), now non-GAAP-profitable with ~22% adjusted FCF margin. Announced ~8% workforce cut. Still GAAP loss-making (op margin ~-29%); ~4.5x EV/Sales, net cash.",
      "bull": "AI-led endpoint plus data analytics; share-taker, ~22% adjusted FCF margin, net cash.",
      "bear": "Distant #2 to CrowdStrike; GAAP op margin ~-29%; pricing pressure; recent layoffs.",
      "r": {
        "val": 3,
        "growth": 10,
        "roic": 2,
        "moat": 6,
        "fcf": 5,
        "bs": 8,
        "scal": 9
      },
      "m": {
        "peTTM": 999,
        "peFwd": 70.4,
        "pegFwd": 4,
        "evEbitda": 60,
        "evSales": 10.0,
        "pfcf": 70,
        "fcfYield": 5,
        "revCagrHist": 21.5,
        "epsCagrFwd": 30,
        "gross": 72.3,
        "op": -22.3,
        "net": -27.8,
        "roic": -12,
        "roe": -23.4,
        "fcfMargin": 5,
        "fcfConv": 60,
        "sbc": 18,
        "netDebtEbitda": -1.5,
        "intCov": 99
      },
      "d": {
        "revPS": 3.4,
        "netCashPS": 2.5,
        "fcfM": 0.22
      }
    },
    {
      "tk": "RPD",
      "nm": "Rapid7",
      "bz": "SIEM + vulnerability management",
      "color": "#1E8E6B",
      "layer": "detect",
      "share": {
        "pct": 6,
        "rank": "#4",
        "conf": "low",
        "market": "vulnerability management + SIEM"
      },
      "price": 20.34,
      "mcap": 1.39,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "A consolidated detection-and-response and exposure platform at a distressed multiple; Q1 2026 revenue $210M (roughly flat YoY), FY26 guide $836-842M implies a decline. FCF guide $125-135M (~15.5% margin) against a $0.48B cap. Net debt from convert notes; the value-trap risk is real.",
      "bull": "Integrated VM + SIEM/MDR at ~4.5x fwd P/E; ~27% FCF yield; ARR ~$830M.",
      "bear": "Revenue flat-to-down with FY26 guide implying decline; net debt; competitive displacement.",
      "r": {
        "val": 7,
        "growth": 2,
        "roic": 5,
        "moat": 5,
        "fcf": 7,
        "bs": 5,
        "scal": 6
      },
      "m": {
        "peTTM": 96.9,
        "peFwd": 11.1,
        "pegFwd": 1,
        "evEbitda": 22.9,
        "evSales": 1.9,
        "pfcf": 6,
        "fcfYield": 27,
        "revCagrHist": -2.5,
        "epsCagrFwd": 5,
        "gross": 69.1,
        "op": 3.1,
        "net": 1.6,
        "roic": 8,
        "roe": 8.0,
        "fcfMargin": 18,
        "fcfConv": 100,
        "sbc": 8,
        "netDebtEbitda": 2.5,
        "intCov": 8
      },
      "d": {
        "revPS": 12.76,
        "netCashPS": -4,
        "fcfM": 0.16
      }
    },
    {
      "tk": "QLYS",
      "nm": "Qualys",
      "bz": "Cloud vulnerability & compliance",
      "color": "#ED2E26",
      "layer": "exposure",
      "share": {
        "pct": 8,
        "rank": "#3",
        "conf": "medium",
        "market": "cloud vulnerability management"
      },
      "price": 240.47,
      "mcap": 8.39,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "A profitable, cash-rich cloud vulnerability and compliance platform; Q1 2026 revenue $176M (+10%), FY26 guide raised to $721-727M. Rare ~31% GAAP operating margin and high-30s FCF margin for security software, with ~$440M net cash and no debt. Now ~12x fwd P/E.",
      "bull": "~31% op margin, high FCF margin and net cash; sticky compliance use-cases; ~12x fwd P/E.",
      "bear": "Modest ~10% growth; broader platforms encroach on exposure management.",
      "r": {
        "val": 6,
        "growth": 5,
        "roic": 9,
        "moat": 7,
        "fcf": 9,
        "bs": 9,
        "scal": 7
      },
      "m": {
        "peTTM": 37.6,
        "peFwd": 27.5,
        "pegFwd": 1.2,
        "evEbitda": 30.3,
        "evSales": 11.0,
        "pfcf": 18,
        "fcfYield": 8,
        "revCagrHist": 10.7,
        "epsCagrFwd": 12,
        "gross": 83.3,
        "op": 34.5,
        "net": 29.6,
        "roic": 29,
        "roe": 36.3,
        "fcfMargin": 38,
        "fcfConv": 110,
        "sbc": 5,
        "netDebtEbitda": -2,
        "intCov": 999
      },
      "d": {
        "revPS": 20.43,
        "netCashPS": 12,
        "fcfM": 0.38
      }
    },
    {
      "tk": "TENB",
      "nm": "Tenable",
      "bz": "Exposure management (Nessus)",
      "color": "#00558C",
      "layer": "exposure",
      "share": {
        "pct": 10,
        "rank": "#2",
        "conf": "medium",
        "market": "vulnerability / exposure management"
      },
      "price": 57.18,
      "mcap": 5.98,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "The Nessus franchise broadening into unified exposure management across cloud, OT and identity (Vulcan, Apex tuck-ins); Q1 2026 revenue +10%, FY26 guide ~7% with lifted outlook. Slight GAAP loss, ~25% FCF margin, ~8.6% FCF yield. Modest net debt from convert notes; ~14x fwd P/E.",
      "bull": "Trusted VM brand plus exposure-management expansion; ~25% FCF margin, ~8.6% FCF yield.",
      "bear": "Crowded exposure market; ~7-10% growth and thin GAAP margin both middling.",
      "r": {
        "val": 6,
        "growth": 6,
        "roic": 5,
        "moat": 6,
        "fcf": 7,
        "bs": 6,
        "scal": 7
      },
      "m": {
        "peTTM": 408.4,
        "peFwd": 23.2,
        "pegFwd": 0.6,
        "evEbitda": 112.6,
        "evSales": 5.9,
        "pfcf": 20,
        "fcfYield": 8.6,
        "revCagrHist": 9.5,
        "epsCagrFwd": 22,
        "gross": 78.1,
        "op": 5.7,
        "net": 1.5,
        "roic": 8,
        "roe": 9.9,
        "fcfMargin": 20,
        "fcfConv": 100,
        "sbc": 8,
        "netDebtEbitda": 0.9,
        "intCov": 10
      },
      "d": {
        "revPS": 9.39,
        "netCashPS": -0.56,
        "fcfM": 0.25
      }
    },
    {
      "tk": "GEN",
      "nm": "Gen Digital",
      "bz": "Consumer cyber-safety (Norton)",
      "color": "#FDB511",
      "layer": "exposure",
      "share": {
        "pct": 40,
        "rank": "#1",
        "conf": "high",
        "market": "consumer cybersecurity subscriptions"
      },
      "price": 32.0,
      "mcap": 18.98,
      "cur": "$",
      "mcapUSD": true,
      "thesis": "The consumer cyber-safety roll-up (Norton, Avast, LifeLock + MoneyLion); FY26 revenue ~$5.0B (+27% reported, ~9% organic), ~50% GAAP operating margin, ~30% FCF margin. New Norton Neo AI browser; ~$2.1B buyback authorization. ~8x forward P/E but carries ~$7B net debt (~3.85x EBITDA).",
      "bull": "Scaled consumer subscriptions, ~50% op margin and ~8x P/E; big buybacks, ~10% FCF yield.",
      "bear": "Mature market with ~9% organic growth; ~3.85x net-debt/EBITDA leverage from M&amp;A.",
      "r": {
        "val": 7,
        "growth": 5,
        "roic": 8,
        "moat": 6,
        "fcf": 9,
        "bs": 5,
        "scal": 6
      },
      "m": {
        "peTTM": 15.7,
        "peFwd": 9.6,
        "pegFwd": 0.5,
        "evEbitda": 10.6,
        "evSales": 5.1,
        "pfcf": 11,
        "fcfYield": 10,
        "revCagrHist": 12.2,
        "epsCagrFwd": 15,
        "gross": 77.4,
        "op": 43.2,
        "net": 23.1,
        "roic": 9,
        "roe": 46.4,
        "fcfMargin": 40,
        "fcfConv": 100,
        "sbc": 3,
        "netDebtEbitda": 3.85,
        "intCov": 8
      },
      "d": {
        "revPS": 8.68,
        "netCashPS": -11,
        "fcfM": 0.3
      }
    }
  ]
};
