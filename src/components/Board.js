import "./Board.css"
import { Field } from "./Field"

export function Board(props){
    return(
        <div className="board">
            {
                props.list.map((data,index)=>{
                    return(
                        <Field data={data} key={index} click={props.click} index={index}/>
                    )
                })
            }

            
        </div>
    )
}