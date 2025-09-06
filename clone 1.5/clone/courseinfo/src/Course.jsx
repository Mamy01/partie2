import Header from "./Header.jsx"
import Content from "./Content.jsx"
import Total from "./Total.jsx"

function Course(props){
    console.log(props)
    return(
        <>
        <Header course={props.course}/>
        <Content course={props.course}/>
        <Total course={props.course} />
        </>
    )
}
export default Course