export const launchFee = 1500;
export const eventPlans = [
    { id: "start", name: "Start", licence: 1500, monthly: 250, hours: 1 },
    { id: "standard", name: "Standard", licence: 2500, monthly: 350, hours: 2 },
    { id: "pro", name: "Pro", licence: 4000, monthly: 500, hours: 3 },
] as const;

export function eventCosts(plan: (typeof eventPlans)[number]) {
    const upkeep = plan.monthly * 12;
    const annual = plan.licence + upkeep;
    return { upkeep, annual, first: annual + launchFee };
}
