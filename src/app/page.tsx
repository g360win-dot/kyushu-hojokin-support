"use client";

import { useRef, useState } from "react";

// ── Brand tokens ──────────────────────────────────────────────────
const N = "#0f172a"; // navy base
const N2 = "#1e293b"; // navy light
const N3 = "#172035"; // navy mid
const N4 = "#080e1a"; // navy deep (footer)
const G = "#c9a84c"; // gold
const G2 = "#dfc87a"; // gold light
const GBG = "rgba(201,168,76,0.08)"; // gold tint bg
const CR = "#f5f0e8"; // cream
const CR2 = "#c8c3b8"; // cream dim
const RBG = "rgba(127,29,29,0.25)"; // red bg
const RBD = "#7f1d1d"; // red border
const RT = "#fca5a5"; // red text

const serif: React.CSSProperties = {
  fontFamily:
    '"Yu Mincho","YuMincho","Hiragino Mincho ProN","MS PMincho",Georgia,serif',
};

// ── Static data ───────────────────────────────────────────────────
const REGIONS = [
  { name: "福岡", emoji: "🌆" },
  { name: "佐賀", emoji: "🌾" },
  { name: "長崎", emoji: "⛵" },
  { name: "熊本", emoji: "🏯" },
  { name: "大分", emoji: "♨️" },
  { name: "宮崎", emoji: "🌴" },
  { name: "鹿児島", emoji: "🌋" },
  { name: "山口", emoji: "🏮" },
  { name: "沖縄", emoji: "🌺" },
];

const FIELDS = [
  {
    id: "night",
    emoji: "🌃",
    label: "ナイトビジネス・風営法",
    sub: "中洲・天神・博多エリア特化",
  },
  {
    id: "visa",
    emoji: "🌏",
    label: "特定技能・外国人雇用",
    sub: "在留資格・登録支援機関",
  },
  {
    id: "transport",
    emoji: "🚚",
    label: "運送業支援",
    sub: "緑ナンバー・2024年問題対応",
  },
  {
    id: "subsidy",
    emoji: "💴",
    label: "補助金・助成金申請",
    sub: "行政書士独占業務として代行",
  },
  {
    id: "realestate",
    emoji: "🏢",
    label: "不動産・店舗開発",
    sub: "農地転換・開発許可・物件選定",
  },
  {
    id: "other",
    emoji: "📋",
    label: "その他の法務相談",
    sub: "会社設立・各種許認可全般",
  },
];

const CONSULTATIONS = [
  { id: "new", emoji: "📝", label: "新規許可・申請をしたい" },
  { id: "renewal", emoji: "🔄", label: "更新・変更手続きが必要" },
  {
    id: "compliance",
    emoji: "⚖️",
    label: "法令遵守・コンプライアンス対策がしたい",
  },
  { id: "funding", emoji: "💼", label: "資金調達・補助金の相談をしたい" },
  { id: "matching", emoji: "🤝", label: "専門家に直接つないでほしい" },
];

const SERVICES = [
  {
    emoji: "🌃",
    title: "ナイトビジネス・風営法",
    badge: "繁華街特化",
    keywords: [
      "風俗営業許可",
      "深夜酒類提供飲食店",
      "図面・求積図作成",
      "中洲",
      "天神",
      "博多",
      "小倉",
    ],
    desc: "中洲・愛敬・天神などの繁華街に精通した専門行政書士が担当。平面図・求積図の作成から許可申請・更新・立ち入り検査対策まで一括サポート。開業スケジュールを最短で実現します。",
  },
  {
    emoji: "🌏",
    title: "特定技能・外国人雇用支援",
    badge: "人手不足解消",
    keywords: [
      "特定技能1号・2号",
      "登録支援機関",
      "在留資格申請",
      "技能実習移行",
      "外国人労働者",
      "雇用契約",
    ],
    desc: "改正入管法に完全対応。登録支援機関として適正な在留資格申請をサポート。受入れ企業の義務履行から支援計画策定まで、外国人雇用の不安をゼロにします。",
  },
  {
    emoji: "🚚",
    title: "運送業支援",
    badge: "2024年問題対応",
    keywords: [
      "緑ナンバー取得",
      "一般貨物自動車運送",
      "白ナンバー規制",
      "労務管理改善",
      "ドライバー過労対策",
      "運送許可",
    ],
    desc: "2024年問題・白ナンバー規制強化に対応した緑ナンバー取得支援。運行管理体制の構築・労務管理改善まで、運送業の法令遵守を完全バックアップします。",
  },
  {
    emoji: "💴",
    title: "補助金・助成金申請",
    badge: "行政書士独占業務",
    keywords: [
      "ものづくり補助金",
      "小規模事業者持続化補助金",
      "事業再構築補助金",
      "IT導入補助金",
      "雇用調整助成金",
    ],
    desc: "改正行政書士法により補助金申請書類の作成は行政書士の独占業務です。有資格者が申請書類を作成することで採択率を最大化。無資格業者による違法リスクを完全排除します。",
  },
  {
    emoji: "🏢",
    title: "不動産実務・店舗開発",
    badge: "農地転換〜開業まで",
    keywords: [
      "農地転換・農地法許可",
      "開発許可（都市計画法）",
      "物件選定サポート",
      "店舗リフォーム相談",
      "建築確認申請",
    ],
    desc: "農地転換・開発許可から物件選定・リフォーム相談まで、店舗開業に必要な法的手続きを一元管理。九州・山口・沖縄の土地事情に精通した専門家が対応します。",
  },
];

type DiagStep = "region" | "field" | "consultation" | "result";

// ── Component helpers ─────────────────────────────────────────────

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        backgroundColor: G,
        color: N,
        borderRadius: 4,
        padding: "5px 14px",
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: "0.1em",
      }}
    >
      {children}
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        color: G,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.2em",
        marginBottom: 14,
        textAlign: "center",
      }}
    >
      ── {children} ──
    </div>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        ...serif,
        fontSize: "clamp(22px,3.5vw,34px)",
        fontWeight: 700,
        color: CR,
        lineHeight: 1.4,
        marginBottom: 14,
        textAlign: "center",
      }}
    >
      {children}
    </h2>
  );
}

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        color: CR2,
        fontSize: 16,
        lineHeight: 1.8,
        textAlign: "center",
        letterSpacing: "0.02em",
      }}
    >
      {children}
    </p>
  );
}

// ── Main component ────────────────────────────────────────────────
export default function Home() {
  const [step, setStep] = useState<DiagStep>("region");
  const [region, setRegion] = useState("");
  const [field, setField] = useState("");
  const [consultation, setConsultation] = useState("");
  const [started, setStarted] = useState(false);
  const diagRef = useRef<HTMLDivElement>(null);

  const scrollToDiag = () => {
    setStarted(true);
    setTimeout(() => {
      diagRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const reset = () => {
    setStep("region");
    setRegion("");
    setField("");
    setConsultation("");
    setStarted(false);
  };

  const fieldLabel = FIELDS.find((f) => f.id === field)?.label ?? field;
  const consultLabel =
    CONSULTATIONS.find((c) => c.id === consultation)?.label ?? consultation;
  const progress =
    step === "region"
      ? 0
      : step === "field"
        ? 33
        : step === "consultation"
          ? 66
          : 100;

  // ── Shared button style for diagnosis choices ──────────────────
  const choiceBtn: React.CSSProperties = {
    backgroundColor: N,
    border: `2px solid rgba(201,168,76,0.35)`,
    borderRadius: 8,
    padding: "0 24px",
    cursor: "pointer",
    color: CR,
    textAlign: "left",
    transition: "border-color 0.15s, background-color 0.15s",
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 16,
    minHeight: 72,
  };

  return (
    <div style={{ backgroundColor: N, color: CR, minHeight: "100vh" }}>
      {/* ════════════════════════════════════════
          HEADER
      ════════════════════════════════════════ */}
      <header
        style={{
          backgroundColor: N4,
          borderBottom: `1px solid rgba(201,168,76,0.25)`,
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 64,
          }}
        >
          <div>
            <div
              style={{
                ...serif,
                color: G,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.12em",
                marginBottom: 2,
              }}
            >
              九州・山口・沖縄
            </div>
            <div
              style={{
                ...serif,
                color: CR,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.04em",
                lineHeight: 1.2,
              }}
            >
              総合経営法務支援プラットフォーム
            </div>
          </div>
          <button
            onClick={scrollToDiag}
            style={{
              backgroundColor: G,
              color: N,
              border: "none",
              borderRadius: 5,
              padding: "10px 22px",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "0.05em",
              whiteSpace: "nowrap",
            }}
          >
            無料診断を受ける
          </button>
        </div>
      </header>

      {/* ════════════════════════════════════════
          HERO
      ════════════════════════════════════════ */}
      <section
        style={{
          padding: "88px 24px 72px",
          textAlign: "center",
          borderBottom: `1px solid rgba(201,168,76,0.15)`,
        }}
      >
        {/* 2026 compliance badge */}
        <div style={{ marginBottom: 32 }}>
          <Badge>⚖️ 2026年1月施行　改正行政書士法　完全対応済</Badge>
        </div>

        <h1
          style={{
            ...serif,
            fontSize: "clamp(26px,4.5vw,52px)",
            fontWeight: 700,
            lineHeight: 1.45,
            marginBottom: 28,
            color: CR,
          }}
        >
          九州・山口・沖縄の経営者を、
          <br />
          <span style={{ color: G }}>有資格者ネットワーク</span>が守る。
        </h1>

        <p
          style={{
            fontSize: "clamp(15px,1.8vw,18px)",
            lineHeight: 1.9,
            color: CR2,
            maxWidth: 680,
            margin: "0 auto 18px",
            letterSpacing: "0.03em",
          }}
        >
          行政書士副会長の監修のもと、九州全県・山口・沖縄をカバーする
          士業ネットワークのハブとして、
          <br />
          あなたの経営課題に最適なスペシャリストを即座にアサインします。
        </p>

        <p
          style={{
            fontSize: 13,
            color: G,
            marginBottom: 44,
            letterSpacing: "0.08em",
            fontWeight: 600,
          }}
        >
          行政書士副会長 監修 ｜ 有資格者ネットワーク ｜ 9地域完全対応
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: 64,
          }}
        >
          <button
            onClick={scrollToDiag}
            style={{
              backgroundColor: G,
              color: N,
              border: "none",
              borderRadius: 7,
              padding: "18px 44px",
              fontSize: 17,
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "0.05em",
              boxShadow: `0 6px 28px rgba(201,168,76,0.45)`,
            }}
          >
            📋　無料 専門家マッチング診断
          </button>
          <a
            href="tel:0000000000"
            style={{
              display: "inline-flex",
              alignItems: "center",
              backgroundColor: "transparent",
              color: CR,
              border: `2px solid rgba(201,168,76,0.5)`,
              borderRadius: 7,
              padding: "18px 44px",
              fontSize: 17,
              fontWeight: 600,
              textDecoration: "none",
              letterSpacing: "0.05em",
            }}
          >
            📞　お電話でのご相談
          </a>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            borderTop: `1px solid rgba(201,168,76,0.18)`,
            paddingTop: 44,
            maxWidth: 720,
            margin: "0 auto",
          }}
        >
          {[
            { num: "9", label: "対応地域" },
            { num: "50+", label: "連携専門家" },
            { num: "5", label: "専門サービス分野" },
            { num: "2026", label: "年法改正 完全対応" },
          ].map((s, i, arr) => (
            <div
              key={i}
              style={{
                flex: "1 1 150px",
                padding: "16px 12px",
                textAlign: "center",
                borderRight:
                  i < arr.length - 1
                    ? "1px solid rgba(201,168,76,0.18)"
                    : "none",
              }}
            >
              <div
                style={{
                  ...serif,
                  fontSize: 40,
                  fontWeight: 700,
                  color: G,
                  lineHeight: 1,
                }}
              >
                {s.num}
              </div>
              <div
                style={{ fontSize: 12, color: CR2, marginTop: 6, letterSpacing: "0.05em" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════
          RISK CONTRAST
      ════════════════════════════════════════ */}
      <section
        style={{
          padding: "80px 24px",
          backgroundColor: N3,
        }}
      >
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <SectionLabel>なぜ有資格者に依頼すべきか</SectionLabel>
          <H2>無資格業者と有資格者の、決定的な差</H2>
          <Sub>
            2026年1月施行の改正行政書士法により、
            <br />
            無資格業者による申請代行の法的リスクは一層高まっています
          </Sub>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: 24,
              marginTop: 48,
            }}
          >
            {/* ── Danger ── */}
            <div
              style={{
                backgroundColor: RBG,
                border: `2px solid ${RBD}`,
                borderRadius: 10,
                padding: 32,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 24,
                }}
              >
                <span style={{ fontSize: 26 }}>⚠️</span>
                <h3
                  style={{
                    ...serif,
                    fontSize: 19,
                    fontWeight: 700,
                    color: RT,
                  }}
                >
                  無資格業者による申請の危険性
                </h3>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  "行政書士法違反となり、依頼者も処罰対象になる恐れ",
                  "申請却下・やり直しで時間と費用が二重にかかる",
                  "不備が原因で許可が降りず、開業・操業が大幅に遅延",
                  "トラブル発生時に法的責任の所在が不明確",
                  "改正法により、補助金申請書類の無資格作成は罰則対象",
                ].map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      color: RT,
                      fontSize: 15,
                      lineHeight: 1.75,
                    }}
                  >
                    <span
                      style={{
                        color: "#ef4444",
                        flexShrink: 0,
                        fontWeight: 700,
                        marginTop: 1,
                      }}
                    >
                      ✕
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Safe ── */}
            <div
              style={{
                backgroundColor: GBG,
                border: `2px solid ${G}`,
                borderRadius: 10,
                padding: 32,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 24,
                }}
              >
                <span style={{ fontSize: 26 }}>🛡️</span>
                <h3
                  style={{
                    ...serif,
                    fontSize: 19,
                    fontWeight: 700,
                    color: G,
                  }}
                >
                  当プラットフォームの安全・安心
                </h3>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  "行政書士副会長の監修・品質管理のもと全申請を実施",
                  "行政書士・社労士・弁護士等の有資格者が正式に代行",
                  "申請の不備・却下リスクを最小化し、確実に許可を取得",
                  "アフターフォロー・変更届・更新まで一貫して対応",
                  "2026年法改正に完全準拠した適法な補助金申請代行",
                ].map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      color: G2,
                      fontSize: 15,
                      lineHeight: 1.75,
                    }}
                  >
                    <span
                      style={{
                        color: G,
                        flexShrink: 0,
                        fontWeight: 700,
                        marginTop: 1,
                      }}
                    >
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SERVICES
      ════════════════════════════════════════ */}
      <section style={{ padding: "80px 24px", backgroundColor: N }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionLabel>SERVICES</SectionLabel>
          <H2>対応サービス一覧</H2>
          <Sub>
            九州・山口・沖縄の経営課題に特化した5つの専門領域
          </Sub>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(310px,1fr))",
              gap: 20,
              marginTop: 48,
            }}
          >
            {SERVICES.map((svc, i) => (
              <div
                key={i}
                className="service-card"
                style={{
                  backgroundColor: N2,
                  borderLeft: `4px solid ${G}`,
                  borderRadius: 9,
                  padding: 28,
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    marginBottom: 14,
                  }}
                >
                  <span style={{ fontSize: 36, flexShrink: 0 }}>{svc.emoji}</span>
                  <div>
                    <span
                      style={{
                        display: "inline-block",
                        backgroundColor: "rgba(201,168,76,0.15)",
                        color: G,
                        fontSize: 10,
                        fontWeight: 700,
                        padding: "2px 8px",
                        borderRadius: 3,
                        marginBottom: 5,
                        letterSpacing: "0.06em",
                      }}
                    >
                      {svc.badge}
                    </span>
                    <h3
                      style={{
                        ...serif,
                        fontSize: 19,
                        fontWeight: 700,
                        color: CR,
                        lineHeight: 1.3,
                      }}
                    >
                      {svc.title}
                    </h3>
                  </div>
                </div>
                <p
                  style={{
                    color: CR2,
                    fontSize: 14,
                    lineHeight: 1.85,
                    marginBottom: 18,
                  }}
                >
                  {svc.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {svc.keywords.map((kw, j) => (
                    <span
                      key={j}
                      style={{
                        backgroundColor: "rgba(201,168,76,0.1)",
                        color: G2,
                        border: "1px solid rgba(201,168,76,0.3)",
                        borderRadius: 4,
                        padding: "3px 8px",
                        fontSize: 11,
                        letterSpacing: "0.03em",
                      }}
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          HUB DIAGRAM
      ════════════════════════════════════════ */}
      <section
        style={{
          padding: "80px 24px",
          backgroundColor: N3,
          borderTop: `1px solid rgba(201,168,76,0.15)`,
        }}
      >
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <SectionLabel>HOW IT WORKS</SectionLabel>
          <H2>専門家マッチングの仕組み</H2>
          <Sub>
            ハブとして機能する当プラットフォームが、
            <br />
            最適な有資格者を確実にアサインします
          </Sub>

          {/* Steps */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 8,
              marginTop: 52,
              marginBottom: 52,
            }}
          >
            {[
              { step: "STEP 1", icon: "👤", title: "無料診断", desc: "3つの質問に答えるだけ" },
              { step: "STEP 2", icon: "🔍", title: "課題を分析", desc: "副会長監修のもと\n最適解を選定" },
              { step: "STEP 3", icon: "🤝", title: "専門家アサイン", desc: "有資格者を\n即座にご紹介" },
              { step: "STEP 4", icon: "✅", title: "申請・解決", desc: "確実な許可取得\n問題解決" },
            ].map((s, i) => (
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", gap: 8 }}
              >
                <div
                  style={{
                    textAlign: "center",
                    backgroundColor: N2,
                    border: `1px solid rgba(201,168,76,0.3)`,
                    borderRadius: 10,
                    padding: "24px 20px",
                    width: 160,
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      color: G,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      marginBottom: 10,
                    }}
                  >
                    {s.step}
                  </div>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>{s.icon}</div>
                  <div
                    style={{
                      ...serif,
                      fontSize: 15,
                      fontWeight: 700,
                      color: CR,
                      marginBottom: 8,
                    }}
                  >
                    {s.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: CR2,
                      lineHeight: 1.65,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {s.desc}
                  </div>
                </div>
                {i < 3 && (
                  <div style={{ color: G, fontSize: 28, flexShrink: 0 }}>›</div>
                )}
              </div>
            ))}
          </div>

          {/* Hub visual */}
          <div
            style={{
              border: `2px solid rgba(201,168,76,0.4)`,
              borderRadius: 14,
              padding: "36px 24px",
              backgroundColor: "rgba(201,168,76,0.05)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                ...serif,
                fontSize: 18,
                fontWeight: 700,
                color: G,
                marginBottom: 20,
              }}
            >
              ハブとして機能するプラットフォーム
            </div>
            {/* Experts */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 16,
              }}
            >
              {[
                "行政書士",
                "社会保険労務士",
                "弁護士",
                "税理士",
                "不動産鑑定士",
                "中小企業診断士",
                "土地家屋調査士",
              ].map((e, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: N2,
                    border: `1px solid rgba(201,168,76,0.4)`,
                    borderRadius: 20,
                    padding: "7px 16px",
                    fontSize: 13,
                    color: CR2,
                  }}
                >
                  {e}
                </div>
              ))}
            </div>
            <div style={{ color: G, fontSize: 28, lineHeight: 1 }}>↕</div>
            {/* Platform hub */}
            <div
              style={{
                display: "inline-block",
                backgroundColor: G,
                color: N,
                borderRadius: 8,
                padding: "14px 36px",
                ...serif,
                fontSize: 16,
                fontWeight: 700,
                margin: "12px 0",
              }}
            >
              総合経営法務支援プラットフォーム（ハブ）
            </div>
            <div style={{ color: G, fontSize: 28, lineHeight: 1 }}>↕</div>
            {/* Client */}
            <div
              style={{
                display: "inline-block",
                backgroundColor: N2,
                border: `2px solid ${G}`,
                borderRadius: 8,
                padding: "14px 36px",
                ...serif,
                fontSize: 15,
                fontWeight: 600,
                color: CR,
                marginTop: 12,
              }}
            >
              九州・山口・沖縄の経営者・事業者
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          DIAGNOSIS FORM
      ════════════════════════════════════════ */}
      <section
        ref={diagRef}
        style={{ padding: "88px 24px", backgroundColor: N }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <SectionLabel>DIAGNOSIS</SectionLabel>
          <H2>無料　専門家マッチング診断</H2>
          <Sub>
            3つの質問に答えるだけで、
            <br />
            2026年法改正対応済みのスペシャリストをご紹介します
          </Sub>

          <div style={{ marginTop: 48 }}>
            {!started ? (
              /* ─ Start card ─ */
              <div
                style={{
                  textAlign: "center",
                  padding: "56px 24px",
                  backgroundColor: N2,
                  borderRadius: 14,
                  border: `2px solid rgba(201,168,76,0.4)`,
                }}
              >
                <div style={{ fontSize: 72, marginBottom: 24 }}>📋</div>
                <h3
                  style={{
                    ...serif,
                    fontSize: 24,
                    fontWeight: 700,
                    color: CR,
                    marginBottom: 16,
                  }}
                >
                  今すぐ診断を開始する
                </h3>
                <p
                  style={{
                    color: CR2,
                    fontSize: 16,
                    lineHeight: 1.8,
                    marginBottom: 36,
                  }}
                >
                  地域・分野・ご相談内容の3ステップで
                  <br />
                  最適な専門家をご紹介します
                </p>
                <button
                  onClick={() => setStarted(true)}
                  style={{
                    backgroundColor: G,
                    color: N,
                    border: "none",
                    borderRadius: 9,
                    padding: "18px 60px",
                    fontSize: 18,
                    fontWeight: 700,
                    cursor: "pointer",
                    letterSpacing: "0.05em",
                    boxShadow: `0 6px 28px rgba(201,168,76,0.5)`,
                  }}
                >
                  診断を始める →
                </button>
              </div>
            ) : (
              /* ─ Quiz card ─ */
              <div
                style={{
                  backgroundColor: N2,
                  borderRadius: 14,
                  border: `2px solid rgba(201,168,76,0.4)`,
                  overflow: "hidden",
                }}
              >
                {/* Progress bar */}
                <div
                  style={{
                    backgroundColor: N3,
                    padding: "16px 28px",
                    borderBottom: `1px solid rgba(201,168,76,0.2)`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 8,
                      fontSize: 13,
                      color: CR2,
                    }}
                  >
                    <span>
                      {step === "region"
                        ? "ステップ 1 / 3：地域"
                        : step === "field"
                          ? "ステップ 2 / 3：相談分野"
                          : step === "consultation"
                            ? "ステップ 3 / 3：相談内容"
                            : "診断完了"}
                    </span>
                    <span style={{ color: G, fontWeight: 600 }}>
                      {progress}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 6,
                      backgroundColor: N,
                      borderRadius: 3,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${progress}%`,
                        backgroundColor: G,
                        borderRadius: 3,
                        transition: "width 0.4s ease",
                      }}
                    />
                  </div>
                </div>

                <div style={{ padding: "36px 28px" }}>
                  {/* ── STEP: region ── */}
                  {step === "region" && (
                    <div>
                      <h3
                        style={{
                          ...serif,
                          fontSize: 22,
                          fontWeight: 700,
                          color: CR,
                          marginBottom: 8,
                        }}
                      >
                        事業所・お住まいの地域を選んでください
                      </h3>
                      <p
                        style={{
                          color: CR2,
                          fontSize: 14,
                          marginBottom: 28,
                        }}
                      >
                        該当する都道府県をタップしてください
                      </p>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3,1fr)",
                          gap: 12,
                        }}
                      >
                        {REGIONS.map((r) => (
                          <button
                            key={r.name}
                            className="diag-btn"
                            onClick={() => {
                              setRegion(r.name);
                              setStep("field");
                            }}
                            style={{
                              backgroundColor: N,
                              border: `2px solid rgba(201,168,76,0.35)`,
                              borderRadius: 9,
                              padding: "20px 8px",
                              cursor: "pointer",
                              textAlign: "center",
                              color: CR,
                              transition:
                                "border-color 0.15s, background-color 0.15s",
                            }}
                          >
                            <div
                              style={{ fontSize: 34, marginBottom: 8 }}
                            >
                              {r.emoji}
                            </div>
                            <div
                              style={{
                                fontSize: 16,
                                fontWeight: 700,
                                letterSpacing: "0.02em",
                              }}
                            >
                              {r.name}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── STEP: field ── */}
                  {step === "field" && (
                    <div>
                      <h3
                        style={{
                          ...serif,
                          fontSize: 22,
                          fontWeight: 700,
                          color: CR,
                          marginBottom: 8,
                        }}
                      >
                        ご相談の分野を選んでください
                      </h3>
                      <p
                        style={{
                          color: CR2,
                          fontSize: 14,
                          marginBottom: 28,
                        }}
                      >
                        <span style={{ color: G, fontWeight: 600 }}>
                          地域：{region}
                        </span>
                        　お困りの分野はどちらですか？
                      </p>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 12,
                        }}
                      >
                        {FIELDS.map((f) => (
                          <button
                            key={f.id}
                            className="diag-btn"
                            onClick={() => {
                              setField(f.id);
                              setStep("consultation");
                            }}
                            style={choiceBtn}
                          >
                            <span
                              style={{ fontSize: 34, flexShrink: 0 }}
                            >
                              {f.emoji}
                            </span>
                            <div style={{ textAlign: "left" }}>
                              <div
                                style={{
                                  fontSize: 17,
                                  fontWeight: 700,
                                  marginBottom: 3,
                                }}
                              >
                                {f.label}
                              </div>
                              <div
                                style={{ fontSize: 13, color: CR2 }}
                              >
                                {f.sub}
                              </div>
                            </div>
                            <span
                              style={{
                                marginLeft: "auto",
                                color: G,
                                fontSize: 22,
                                flexShrink: 0,
                              }}
                            >
                              ›
                            </span>
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => setStep("region")}
                        style={{
                          marginTop: 18,
                          color: CR2,
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontSize: 14,
                        }}
                      >
                        ← 地域を選び直す
                      </button>
                    </div>
                  )}

                  {/* ── STEP: consultation ── */}
                  {step === "consultation" && (
                    <div>
                      <h3
                        style={{
                          ...serif,
                          fontSize: 22,
                          fontWeight: 700,
                          color: CR,
                          marginBottom: 8,
                        }}
                      >
                        ご相談の内容を選んでください
                      </h3>
                      <p
                        style={{
                          color: CR2,
                          fontSize: 14,
                          marginBottom: 28,
                        }}
                      >
                        <span style={{ color: G, fontWeight: 600 }}>
                          {region}　{fieldLabel}
                        </span>
                        　どのようなことでお困りですか？
                      </p>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 12,
                        }}
                      >
                        {CONSULTATIONS.map((c) => (
                          <button
                            key={c.id}
                            className="diag-btn"
                            onClick={() => {
                              setConsultation(c.id);
                              setStep("result");
                            }}
                            style={choiceBtn}
                          >
                            <span
                              style={{ fontSize: 32, flexShrink: 0 }}
                            >
                              {c.emoji}
                            </span>
                            <span
                              style={{
                                fontSize: 16,
                                fontWeight: 600,
                                textAlign: "left",
                              }}
                            >
                              {c.label}
                            </span>
                            <span
                              style={{
                                marginLeft: "auto",
                                color: G,
                                fontSize: 22,
                                flexShrink: 0,
                              }}
                            >
                              ›
                            </span>
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => setStep("field")}
                        style={{
                          marginTop: 18,
                          color: CR2,
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontSize: 14,
                        }}
                      >
                        ← 分野を選び直す
                      </button>
                    </div>
                  )}

                  {/* ── STEP: result ── */}
                  {step === "result" && (
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 72, marginBottom: 16 }}>✅</div>
                      <Badge>診断完了</Badge>
                      <h3
                        style={{
                          ...serif,
                          fontSize: "clamp(20px,3vw,28px)",
                          fontWeight: 700,
                          color: CR,
                          margin: "24px 0",
                          lineHeight: 1.55,
                        }}
                      >
                        2026年法改正対応済みの
                        <br />
                        <span style={{ color: G }}>
                          スペシャリストを即座にアサインします
                        </span>
                      </h3>

                      {/* Summary */}
                      <div
                        style={{
                          backgroundColor: N,
                          border: `1px solid rgba(201,168,76,0.35)`,
                          borderRadius: 9,
                          padding: "24px 28px",
                          marginBottom: 28,
                          textAlign: "left",
                        }}
                      >
                        <div
                          style={{
                            fontSize: 12,
                            color: G,
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            marginBottom: 16,
                          }}
                        >
                          診断結果
                        </div>
                        {[
                          { label: "対象地域", value: region },
                          { label: "相談分野", value: fieldLabel },
                          { label: "ご相談内容", value: consultLabel },
                        ].map((item, i) => (
                          <div
                            key={i}
                            style={{
                              display: "flex",
                              gap: 16,
                              marginBottom: i < 2 ? 12 : 0,
                              fontSize: 15,
                              alignItems: "baseline",
                            }}
                          >
                            <span
                              style={{
                                color: G,
                                fontWeight: 600,
                                minWidth: 108,
                                flexShrink: 0,
                              }}
                            >
                              {item.label}
                            </span>
                            <span style={{ color: CR }}>{item.value}</span>
                          </div>
                        ))}
                      </div>

                      <p
                        style={{
                          color: CR2,
                          fontSize: 15,
                          lineHeight: 1.9,
                          marginBottom: 36,
                        }}
                      >
                        行政書士副会長監修のもと、{region}エリアの
                        {fieldLabel}に精通した
                        <br />
                        有資格スペシャリストをご紹介いたします。
                        <br />
                        まずは無料相談からお気軽にどうぞ。
                      </p>

                      <div
                        style={{
                          display: "flex",
                          gap: 16,
                          justifyContent: "center",
                          flexWrap: "wrap",
                          marginBottom: 24,
                        }}
                      >
                        <a
                          href="#"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            backgroundColor: "#06C755",
                            color: "#fff",
                            borderRadius: 8,
                            padding: "16px 32px",
                            fontSize: 16,
                            fontWeight: 700,
                            textDecoration: "none",
                            letterSpacing: "0.03em",
                          }}
                        >
                          💬　LINEで無料相談
                        </a>
                        <a
                          href="tel:0000000000"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            backgroundColor: G,
                            color: N,
                            borderRadius: 8,
                            padding: "16px 32px",
                            fontSize: 16,
                            fontWeight: 700,
                            textDecoration: "none",
                            letterSpacing: "0.03em",
                          }}
                        >
                          📞　電話で相談する
                        </a>
                      </div>
                      <button
                        onClick={reset}
                        style={{
                          color: CR2,
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontSize: 14,
                          textDecoration: "underline",
                        }}
                      >
                        最初からやり直す
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          COVERAGE AREAS
      ════════════════════════════════════════ */}
      <section
        style={{
          padding: "72px 24px",
          backgroundColor: N3,
          borderTop: `1px solid rgba(201,168,76,0.15)`,
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionLabel>COVERAGE</SectionLabel>
          <H2>対応エリア</H2>
          <Sub>九州全県・山口・沖縄を完全網羅</Sub>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))",
              gap: 14,
              marginTop: 44,
            }}
          >
            {REGIONS.map((r) => (
              <div
                key={r.name}
                style={{
                  backgroundColor: N2,
                  border: `1px solid rgba(201,168,76,0.28)`,
                  borderRadius: 9,
                  padding: "22px 12px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 10 }}>
                  {r.emoji}
                </div>
                <div
                  style={{
                    ...serif,
                    fontSize: 17,
                    fontWeight: 600,
                    color: CR,
                    marginBottom: 5,
                  }}
                >
                  {r.name}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: G,
                    letterSpacing: "0.08em",
                    fontWeight: 600,
                  }}
                >
                  対応中
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FINAL CTA
      ════════════════════════════════════════ */}
      <section
        style={{
          padding: "88px 24px",
          textAlign: "center",
          backgroundColor: N,
          borderTop: `2px solid rgba(201,168,76,0.35)`,
        }}
      >
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ marginBottom: 28 }}>
            <Badge>2026年1月施行　改正行政書士法　完全対応済</Badge>
          </div>
          <h2
            style={{
              ...serif,
              fontSize: "clamp(24px,4vw,40px)",
              fontWeight: 700,
              color: CR,
              marginBottom: 20,
              lineHeight: 1.5,
            }}
          >
            経営の法務課題は、
            <br />
            <span style={{ color: G }}>有資格者に任せる時代</span>です。
          </h2>
          <p
            style={{
              color: CR2,
              fontSize: 16,
              lineHeight: 1.9,
              marginBottom: 44,
            }}
          >
            無資格業者によるリスクを排除し、行政書士副会長監修のもとで
            <br />
            九州・山口・沖縄の経営者を正式かつ誠実にサポートします。
          </p>
          <div
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={scrollToDiag}
              style={{
                backgroundColor: G,
                color: N,
                border: "none",
                borderRadius: 9,
                padding: "18px 50px",
                fontSize: 18,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.05em",
                boxShadow: `0 6px 28px rgba(201,168,76,0.5)`,
              }}
            >
              📋　無料診断を受ける
            </button>
            <a
              href="tel:0000000000"
              style={{
                display: "inline-flex",
                alignItems: "center",
                backgroundColor: "transparent",
                color: CR,
                border: `2px solid rgba(201,168,76,0.5)`,
                borderRadius: 9,
                padding: "18px 50px",
                fontSize: 18,
                fontWeight: 600,
                textDecoration: "none",
                letterSpacing: "0.05em",
              }}
            >
              📞　電話で相談
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════ */}
      <footer
        style={{
          backgroundColor: N4,
          borderTop: `1px solid rgba(201,168,76,0.2)`,
          padding: "52px 24px 32px",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 36,
              marginBottom: 44,
            }}
          >
            {/* Brand */}
            <div>
              <div
                style={{
                  ...serif,
                  color: G,
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  marginBottom: 6,
                }}
              >
                九州・山口・沖縄
              </div>
              <div
                style={{
                  ...serif,
                  color: CR,
                  fontSize: 16,
                  fontWeight: 700,
                  marginBottom: 16,
                  lineHeight: 1.5,
                }}
              >
                総合経営法務支援
                <br />
                プラットフォーム
              </div>
              <p
                style={{
                  color: CR2,
                  fontSize: 13,
                  lineHeight: 1.9,
                }}
              >
                行政書士副会長監修のもと、
                <br />
                有資格者ネットワークが
                <br />
                あなたの経営を守ります。
              </p>
            </div>

            {/* Services */}
            <div>
              <div
                style={{
                  color: G,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  marginBottom: 18,
                }}
              >
                サービス
              </div>
              {SERVICES.map((s) => (
                <div
                  key={s.title}
                  style={{ color: CR2, fontSize: 13, marginBottom: 10, lineHeight: 1.5 }}
                >
                  {s.emoji}　{s.title}
                </div>
              ))}
            </div>

            {/* Coverage */}
            <div>
              <div
                style={{
                  color: G,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  marginBottom: 18,
                }}
              >
                対応エリア
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px 14px",
                }}
              >
                {REGIONS.map((r) => (
                  <span key={r.name} style={{ color: CR2, fontSize: 13 }}>
                    {r.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <div
                style={{
                  color: G,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  marginBottom: 18,
                }}
              >
                ご相談・お問い合わせ
              </div>
              <div style={{ color: CR2, fontSize: 14, lineHeight: 2.2 }}>
                <div>📞 TEL：000-0000-0000</div>
                <div>💬 LINE公式アカウント</div>
                <div>🕐 受付時間 9:00〜18:00</div>
                <div>📅 土日祝 応相談</div>
              </div>
            </div>
          </div>

          <div
            style={{
              borderTop: `1px solid rgba(201,168,76,0.18)`,
              paddingTop: 24,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
              alignItems: "center",
            }}
          >
            <div
              style={{
                color: CR2,
                fontSize: 12,
                letterSpacing: "0.04em",
              }}
            >
              行政書士副会長 監修 ｜ 2026年1月施行 改正行政書士法 完全対応
            </div>
            <div style={{ color: CR2, fontSize: 12 }}>
              © 2026 九州・山口・沖縄 総合経営法務支援プラットフォーム
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
