import Record from "../models/record.model.js";

export const totalIncome = async (req, res) => {
    try {
        const result = await Record.aggregate([
            { $match: { type: "income" } },
            { $group: { _id: null, total: { $sum: "$amount" } } },
        ]);
        res.json(result[0] || { total: 0 });
    } catch (error) {
        res.status(501).json(res.error);
    }
}

export const totalExpenses = async (req, res) => {
    try {
        const result = await Record.aggregate([
            { $match: { type: "expense" } },
            { $group: { _id: null, total: { $sum: "$amount" } } },
        ]);
        res.json(result[0] || { total: 0 });
    } catch (error) {
        res.status(501).json(res.error);
    }
}

export const catergorySummary = async (req, res) => {
    try {
        const result = await Record.aggregate([
            { $group: { _id: "$catergory", total: { $sum: "$amount" } } },
        ]);
        res.json(result);
    } catch (error) {
        res.status(501).json(res.error);
    }
}