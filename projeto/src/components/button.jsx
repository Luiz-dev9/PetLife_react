export default function BNT({ children, onClick }) {
    return (
        <button onClick={onClick}>
            {children}
        </button>
    );
}
