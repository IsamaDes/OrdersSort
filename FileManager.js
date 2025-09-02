const fs = require("fs");
const csv = require("csv-parser");
const { ChartJSNodeCanvas } = require("chartjs-node-canvas");

// 1. Make a copy of the file
fs.copyFileSync("orders.csv", "orders_copy.csv");

// Arrays to store data
let orders = [];

// Read CSV
fs.createReadStream("orders.csv")
  .pipe(csv())
  .on("data", (row) => {
    // Convert Order Amount to number
    row["Order Amount"] = parseFloat(row["Order Amount"]);
    orders.push(row);
  })
  .on("end", async () => {
    // 2. Total order value for John Doe (orders > 100)
    let johnDoeTotal = orders
      .filter(
        (o) => o["Customer Name"] === "John Doe" && o["Order Amount"] > 100
      )
      .reduce((sum, o) => sum + o["Order Amount"], 0);
    johnDoeTotal = Math.round(johnDoeTotal);
    console.log(
      `Total order value for John Doe (orders > $100): $${johnDoeTotal}`
    );

    // 3. Country with highest total revenue (orders > 100)
    let countryRevenue = {};
    orders
      .filter((o) => o["Order Amount"] > 100)
      .forEach((o) => {
        countryRevenue[o["Country"]] =
          (countryRevenue[o["Country"]] || 0) + o["Order Amount"];
      });

    let topCountry = Object.keys(countryRevenue).reduce((a, b) =>
      countryRevenue[a] > countryRevenue[b] ? a : b
    );
    let topCountryRevenue = Math.round(countryRevenue[topCountry]);
    console.log(
      `Country with highest total revenue (orders > $100): ${topCountry} ($${topCountryRevenue})`
    );

    // 4. Average order amount for orders > 100
    let ordersOver100 = orders.filter((o) => o["Order Amount"] > 100);
    let avgOrder =
      ordersOver100.reduce((sum, o) => sum + o["Order Amount"], 0) /
      ordersOver100.length;
    avgOrder = Math.round(avgOrder);
    console.log(`Average order amount for orders > $100: $${avgOrder}`);

    // 5. Bar chart of total revenue by country (orders > 50)
    let countryRevenue50 = {};
    orders
      .filter((o) => o["Order Amount"] > 50)
      .forEach((o) => {
        countryRevenue50[o["Country"]] =
          (countryRevenue50[o["Country"]] || 0) + o["Order Amount"];
      });

    const countries = Object.keys(countryRevenue50);
    const revenues = Object.values(countryRevenue50).map((v) => Math.round(v));

    const width = 800; // px
    const height = 600; // px
    const chartCallback = (ChartJS) => {};
    const chartJSNodeCanvas = new ChartJSNodeCanvas({
      width,
      height,
      chartCallback,
    });

    const configuration = {
      type: "bar",
      data: {
        labels: countries,
        datasets: [
          {
            label: "Total Revenue ($)",
            data: revenues,
            backgroundColor: "skyblue",
          },
        ],
      },
      options: {
        plugins: {
          title: {
            display: true,
            text: "Total Revenue by Country (Orders > $50)",
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    };

    const image = await chartJSNodeCanvas.renderToBuffer(configuration);
    fs.writeFileSync("revenue_by_country.png", image);
    console.log("Bar chart saved as revenue_by_country.png");
  });
