"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const envFile = `.env.${process.env.NODE_ENV || "dev"}`;
const result = dotenv_1.default.config({ path: envFile });
if (result.error) {
    console.warn(`Failed to load ${envFile} file`);
}
const PORT = parseInt(process.env.PORT || "4000", 10);
const app = (0, express_1.default)();
app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map