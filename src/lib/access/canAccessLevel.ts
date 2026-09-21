export type Tier = "guest" | "free" | "pro";

export function canAccessLevel(level: string, tier: Tier): boolean {
    if (level === "Beginner") return true;
    if (level === "Intermediate") return tier === "free" || tier === "pro";
    return tier === "pro"; // Advanced, Ultimate
}

export const LEVEL_ORDER: Record<string, number> = {
    Beginner: 0,
    Intermediate: 1,
    Advanced: 2,
    Ultimate: 3,
};