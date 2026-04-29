export const submitGovtForm = (data) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const trackingId = `GOV-${Date.now().toString().slice(-6)}`;
            resolve({ trackingId, submittedAt: new Date().toLocaleString() });
        }, 1200);
    });
};
