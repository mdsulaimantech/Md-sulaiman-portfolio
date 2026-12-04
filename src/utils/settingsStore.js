const Settings = require("../model/Settings");

const SETTINGS_KEY = "main";

// Document না থাকলে default মান দিয়ে নিজে বানায়। প্রতিবার একই document ফেরত দেয়।
const getSettings = () =>
    Settings.findOneAndUpdate(
        { key: SETTINGS_KEY },
        { $setOnInsert: { key: SETTINGS_KEY } },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
    ).lean();

module.exports = { getSettings, SETTINGS_KEY };