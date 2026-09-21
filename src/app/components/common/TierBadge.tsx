type TierBadgeProps = {
  tier: "free" | "pro";
};

export default function TierBadge({ tier }: TierBadgeProps) {
  const isPro = tier === "pro";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 600,
        backgroundColor: isPro ? "#1D9E75" : "#e5e5e5",
        color: isPro ? "#ffffff" : "#555555",
      }}
    >
      {isPro ? "PRO" : "FREE"}
    </span>
  );
}