
// type des property
type Props = {
    classes: string;
    children: React.ReactElement
    action:()=> null;
}

function ActionButton({classes, children, action}: Props) {
    return (
        <button type="button" className={`p-2 text-center ${classes}`}>
            {children}
        </button>
    )
}
export default ActionButton
