import expressApp from "./expressApi.js";
const Port = 3001;
export const startServer = async () => {
    try {
        expressApp.listen(Port, () => {
            console.log(`Catalog Service is running on port ${Port}`);
        });
    }
    catch (err) {
        console.error("Failed to start server:", err);
        process.exit(1);
    }
};
startServer();
process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception:", err);
    process.exit(1);
});
