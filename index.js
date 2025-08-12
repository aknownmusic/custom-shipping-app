const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

app.post("/rates", (req, res) => {
  const items = req.body.rate.items || [];
  const skus = items.map(item => item.sku);

  let shippingPrice = 0;

  // Your custom logic
  if (skus.includes("SPIN001") && skus.includes("BENCH001")) {
    shippingPrice = 75;
  } else if (skus.includes("SPIN001")) {
    shippingPrice = 75;
  } else if (skus.includes("BENCH001")) {
    shippingPrice = 15;
  }

  const rateResponse = {
    rates: [
      {
        service_name: "Custom Pallet Shipping",
        service_code: "PALLET_SHIP",
        total_price: `${shippingPrice * 100}`, // Shopify expects cents
        currency: "EUR",
        min_delivery_date: new Date(Date.now() + 2 * 86400000).toISOString(),
        max_delivery_date: new Date(Date.now() + 5 * 86400000).toISOString(),
      }
    ]
  };

  console.log("Rates sent:", rateResponse);
  res.json(rateResponse);
});

app.get("/", (req, res) => {
  res.send("Custom Shipping App is running.");
});

app.listen(PORT, () => {
  console.log(`🚀 App listening on port ${PORT}`);
});
