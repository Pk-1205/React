
function handleFormSubmit(event){
    event.preventDefault();

    console.log("Form is Submitted");
}

export default function Form(){
    return (
        <form onSubmit={handleFormSubmit}>
            <input type="text" placeholder="Writr Here" />
            <button >Submit!</button>
        </form>
    );
}