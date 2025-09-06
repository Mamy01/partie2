import Header from "./Header.jsx"
import Content from "./Content.jsx"

function Course(props){
    console.log(props)
    return(
        <>
        <Header course={props.course}/>
        <Content course={props.course}/>
        </>
    )
}
export default Course