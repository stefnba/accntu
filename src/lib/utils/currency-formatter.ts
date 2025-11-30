/**
 * Formats a currency amount.
 * @param amount - The amount to format.
 * @param currency - The currency to format the amount in. If not provided, it's ignore
 * @returns The formatted currency amount as a string.
 */
export const formatCurrency = (amount: string | number | null, currency?: string) => {
    // if no amount, return n/a
    if (!amount) return 'n/a';

    const value = typeof amount === 'string' ? parseFloat(amount) : amount;

    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
};

// export const formatCurrency = (amount: number, currency: string) => {
//     // Fallback for invalid currency to prevent crashes
//     if (!currency || currency.length !== 3) {
//         console.warn(`Invalid currency code provided: "${currency}". Falling back to 'USD'.`);

//         currency = 'USD';
//     }

//     try {
//         return new Intl.NumberFormat('en-US', {
//             style: 'currency',
//             currency,
//         }).format(amount);
//     } catch (error) {
//         console.error(`Error formatting currency:`, { amount, currency, error });
//         // Return a simple formatted string as a last resort
//         return `${currency} ${amount.toFixed(2)}`;
//     }
// };
