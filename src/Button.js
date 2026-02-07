const Button = ({ func_name,btn_text }) => {
    return (
    <button onClick = { func_name } >{btn_text}</button>    
    )
}

export default Button