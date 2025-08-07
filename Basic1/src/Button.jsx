function printello(){
    console.log("Hello");
}

export default function Button(){
    return(
        <div>
            <button onClick={printello}>click me</button>
        </div>
    )
}