import app from "./app";

const startServer = () => {
  const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Library Book Management Server listening on port ${PORT}`);
    });
}

startServer();
