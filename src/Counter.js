import Button from "./Button"

const Counter = ({val, handleIncrementButton, handleDecrementButton}) => {
    return(
        <div className="counter">
            <h1>{val}</h1>
            <Button func_name={handleIncrementButton} btn_text="Inc"></Button>
            <Button func_name={handleDecrementButton} btn_text="Dec"></Button>
        </div>
    )
}

export default Counter