export const taxConfig = {
    salesTax: {
        standardRate: 13, // 13% standard VAT
        reducedRate: 5,   // 5% reduced rate for specific items
        zeroRate: 0,      // 0% exempt items
        
        categories: {
            "Coffee": "standard",
            "Food": "reduced",
            "Retail": "standard",
            "Beverages": "standard",
            "Bakery": "reduced",
            "Tea": "standard"
        }
    },
    businessTax: {
        corporateIncomeRate: 25 // 25% flat corporate income tax
    }
};

export function getRateForCategory(category: string): number {
    const type = taxConfig.salesTax.categories[category as keyof typeof taxConfig.salesTax.categories] || "standard";
    if (type === "standard") return taxConfig.salesTax.standardRate;
    if (type === "reduced") return taxConfig.salesTax.reducedRate;
    return taxConfig.salesTax.zeroRate;
}
