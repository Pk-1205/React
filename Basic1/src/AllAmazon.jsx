import "./AllAmazon.css";
import Price from "./Price.jsx";
function AllAmazon({title , ind}) {
    let oldPrice = ["12000","50000","150000","40000"];
    let newPrice = ["11000","45000","130000","38000"];
    let discription = [
        ["This is DPI ",  "Progarmmable Button"],
        ["This is iphone", "16GB , 112GB"],
        ["This is mackBook 4", "16Gb , 512 GB SSD"],
        ["This MagicBook", "16 GB with 512Gm SSD"]
    ];
  return (
    <div className="AllAmazon">
      <h3>{title}</h3>
      <h4></h4>
      <p>{discription[ind][0]}</p>
      <p>{discription[ind][1]}</p>
      <Price oldPrice={oldPrice[ind]} newPrice={newPrice[ind]}/>
    </div>
  );
}

export default AllAmazon;
