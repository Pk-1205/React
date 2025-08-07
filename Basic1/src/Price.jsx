export default function Price({oldPrice, newPrice}){
   let oldStyle = {
  textDecorationLine: "line-through",
  color: "black"
};

let newStyle={
    fontWeight: "bold",
    color: "red"
    
};
let newStyle1 = {
  backgroundColor: "#e0c367",
  height: "25px",
  borderBottomLeftRadius: "15px",
  borderBottomRightRadius: "15px"
};


    return (
        <div style={newStyle1}>
            <span style={oldStyle}>{oldPrice}</span>
             &nbsp; &nbsp; &nbsp;
            <span style={newStyle}>{newPrice}</span>
        </div>
    );
}