export function Field(props){
    function click(){
        props.click(props.index);
    }

    if(props.data == "X"){
        return(
            <div className="field xcell"onClick={click}>{props.data}</div>
        )
    }else{
        return(
            <div className="field ocell" onClick={click}>{props.data}</div>
        )
    }
}