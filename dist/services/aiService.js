export const analyzeWater = (data) => {
    const { temperature, ph, oxygen } = data;
    let status = "optimal";
    let action = "NONE";
    if (ph < 6.5 || ph > 8.5 || oxygen < 5 || temperature > 32) {
        status = "toxic";
        action = "CHANGE_WATER";
    }
    else if (ph < 6.8 || ph > 8.0 || oxygen < 6) {
        status = "warning";
        action = "CLEAN_GLASS";
    }
    return { status, action };
};
//# sourceMappingURL=aiService.js.map