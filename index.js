function price() {
  let price = prompt("please Enter the price ? ");
  let discount = prompt(
    "please Enter the discount (-) or the tax (+) ? Ex: -10 ",
  );

  let percentageprice = price - price * (-discount / 100);

  console.log("your final price is " + percentageprice);
}
