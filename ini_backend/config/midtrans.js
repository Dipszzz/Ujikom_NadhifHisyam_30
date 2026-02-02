import midtransClient from "midtrans-client";

const snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: "YOUR_SANDBOX_SERVER_KEY",
  clientKey: "YOUR_SANDBOX_CLIENT_KEY"
});

export default snap;
