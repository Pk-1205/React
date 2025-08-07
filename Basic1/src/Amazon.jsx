import AllAmazon from "./AllAmazon.jsx";
function Amazone(){
    let style ={
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "centre",
        alignitems: "centre"
    };
     return (
    <div style={style}> 
      <AllAmazon title="Logitech Mx Master" ind={0} />
      <AllAmazon title="apple Moblie" ind={1} />
      <AllAmazon title="MacBook" ind={2} />
      <AllAmazon title="Honor " ind={3} />
    </div>
  );
}
export default Amazone;