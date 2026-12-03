export default function ErrorMessage({ message }: { message: string }) {
    return (
        <div className="w-full alert alert-error alert-soft alert-vertical">
            <p>{message}</p>
        </div>
    );
}
