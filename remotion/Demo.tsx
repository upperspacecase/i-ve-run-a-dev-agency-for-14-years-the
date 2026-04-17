import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";

const FPS = 30;
const DURATION = 180;

const Panel: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      background: "#ffffff",
      border: "1px solid #E5E5E0",
      borderRadius: 14,
      boxShadow:
        "0 1px 2px rgba(10,10,10,0.04), 0 8px 30px rgba(10,10,10,0.06)",
      padding: 28,
      ...style,
    }}
  >
    {children}
  </div>
);

const Dot: React.FC<{ color: string }> = ({ color }) => (
  <span
    style={{
      display: "inline-block",
      width: 10,
      height: 10,
      borderRadius: 999,
      background: color,
      marginRight: 10,
    }}
  />
);

const InvoiceRow: React.FC<{
  client: string;
  amount: string;
  days: number;
  highlight?: boolean;
  status: "overdue" | "draft" | "sent" | "paid";
  delay?: number;
}> = ({ client, amount, days, highlight, status, delay = 0 }) => {
  const frame = useCurrentFrame();
  const appear = spring({
    frame: frame - delay,
    fps: FPS,
    config: { damping: 200 },
  });

  const statusMap = {
    overdue: { color: "#B91C1C", label: `${days} days overdue` },
    draft: { color: "#0A0A0A", label: "Draft ready" },
    sent: { color: "#0A0A0A", label: "Chase sent" },
    paid: { color: "#16A34A", label: "Paid" },
  } as const;

  const s = statusMap[status];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 18px",
        borderRadius: 10,
        background: highlight ? "#FEF2F2" : "transparent",
        borderBottom: "1px solid #F1F1EC",
        opacity: appear,
        transform: `translateY(${(1 - appear) * 8}px)`,
        fontSize: 18,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Dot color={s.color} />
        <span style={{ fontWeight: 600, color: "#0A0A0A" }}>{client}</span>
      </div>
      <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
        <span style={{ color: "#525252" }}>{s.label}</span>
        <span
          style={{
            fontWeight: 600,
            color: status === "paid" ? "#16A34A" : "#0A0A0A",
            width: 90,
            textAlign: "right",
          }}
        >
          {amount}
        </span>
      </div>
    </div>
  );
};

const TypedLine: React.FC<{
  text: string;
  startFrame: number;
  charsPerFrame?: number;
}> = ({ text, startFrame, charsPerFrame = 0.8 }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame);
  const count = Math.min(text.length, Math.floor(local * charsPerFrame));
  return <span>{text.slice(0, count)}</span>;
};

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const headerIn = spring({ frame, fps: FPS, config: { damping: 200 } });
  return (
    <AbsoluteFill
      style={{
        padding: 48,
        justifyContent: "center",
      }}
    >
      <Panel>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 22,
            opacity: headerIn,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 13,
                letterSpacing: 1.2,
                color: "#737373",
                fontWeight: 600,
                textTransform: "uppercase",
              }}
            >
              Open invoices
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>
              $48,200 outstanding
            </div>
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#B91C1C",
              fontWeight: 600,
            }}
          >
            1 client = 62% of revenue
          </div>
        </div>

        <InvoiceRow
          client="Northbeam Studio"
          amount="$29,800"
          days={47}
          highlight
          status="overdue"
          delay={12}
        />
        <InvoiceRow
          client="Helix Labs"
          amount="$8,400"
          days={12}
          status="overdue"
          delay={24}
        />
        <InvoiceRow
          client="Meridian Coop"
          amount="$10,000"
          days={3}
          status="overdue"
          delay={36}
        />
      </Panel>

      <div
        style={{
          position: "absolute",
          bottom: 56,
          left: 48,
          right: 48,
          fontSize: 15,
          color: "#525252",
          opacity: interpolate(frame, [40, 55], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        Payroll in 6 days. Northbeam is 47 days late.
      </div>
    </AbsoluteFill>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const inOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        padding: 48,
        justifyContent: "center",
        opacity: inOpacity,
      }}
    >
      <Panel>
        <div
          style={{
            fontSize: 13,
            letterSpacing: 1.2,
            color: "#737373",
            fontWeight: 600,
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          Chase draft · Northbeam Studio
        </div>
        <div
          style={{
            fontSize: 15,
            color: "#525252",
            marginBottom: 18,
            borderBottom: "1px solid #F1F1EC",
            paddingBottom: 14,
          }}
        >
          To: jess@northbeam.studio · Subject: Invoice #2041 —{" "}
          <span style={{ color: "#0A0A0A", fontWeight: 600 }}>
            sequence #3 of 5
          </span>
        </div>
        <div
          style={{
            fontSize: 19,
            lineHeight: 1.55,
            color: "#0A0A0A",
            minHeight: 180,
          }}
        >
          <div>
            <TypedLine text="Hey Jess —" startFrame={10} charsPerFrame={0.6} />
          </div>
          <div style={{ marginTop: 10 }}>
            <TypedLine
              text="Quick nudge on #2041 ($29,800). It cleared approval on the 12th and is now 47 days out."
              startFrame={22}
            />
          </div>
          <div style={{ marginTop: 10 }}>
            <TypedLine
              text="If there's a blocker on your side I can help unpick it — otherwise a quick pay date this week would be a huge help."
              startFrame={70}
            />
          </div>
          <div style={{ marginTop: 14 }}>
            <TypedLine text="— Tay" startFrame={130} charsPerFrame={0.4} />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 10,
            marginTop: 24,
            opacity: interpolate(frame, [140, 155], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 8,
              border: "1px solid #E5E5E0",
              fontSize: 14,
              color: "#525252",
              fontWeight: 500,
            }}
          >
            Edit
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 8,
              border: "1px solid #E5E5E0",
              fontSize: 14,
              color: "#525252",
              fontWeight: 500,
            }}
          >
            Soften tone
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 8,
              background: "#16A34A",
              fontSize: 14,
              color: "#ffffff",
              fontWeight: 600,
              boxShadow: "0 2px 8px rgba(22,163,74,0.25)",
            }}
          >
            Approve & send
          </div>
        </div>
      </Panel>
    </AbsoluteFill>
  );
};

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const inOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const checkScale = spring({
    frame: frame - 18,
    fps: FPS,
    config: { damping: 9, stiffness: 160 },
  });
  return (
    <AbsoluteFill
      style={{
        padding: 48,
        justifyContent: "center",
        opacity: inOpacity,
      }}
    >
      <Panel>
        <div
          style={{
            fontSize: 13,
            letterSpacing: 1.2,
            color: "#737373",
            fontWeight: 600,
            textTransform: "uppercase",
            marginBottom: 22,
          }}
        >
          Open invoices · updated just now
        </div>

        <InvoiceRow
          client="Northbeam Studio"
          amount="$29,800"
          days={0}
          status="paid"
          delay={10}
        />
        <InvoiceRow
          client="Helix Labs"
          amount="$8,400"
          days={12}
          status="sent"
          delay={22}
        />
        <InvoiceRow
          client="Meridian Coop"
          amount="$10,000"
          days={3}
          status="draft"
          delay={34}
        />

        <div
          style={{
            marginTop: 28,
            padding: 18,
            background: "#F0FDF4",
            border: "1px solid #BBF7D0",
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              background: "#16A34A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${checkScale})`,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13l4 4L19 7"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#14532D" }}>
              Northbeam paid $29,800 this morning
            </div>
            <div style={{ fontSize: 14, color: "#166534", marginTop: 2 }}>
              Payroll covered. 2 chases still in queue.
            </div>
          </div>
        </div>
      </Panel>
    </AbsoluteFill>
  );
};

export const Demo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#F5F5F0" }}>
      <Sequence from={0} durationInFrames={60}>
        <Scene1 />
      </Sequence>
      <Sequence from={60} durationInFrames={90}>
        <Scene2 />
      </Sequence>
      <Sequence from={150} durationInFrames={durationInFrames - 150}>
        <Scene3 />
      </Sequence>
    </AbsoluteFill>
  );
};

export const DEMO_DURATION = DURATION;
export const DEMO_FPS = FPS;
