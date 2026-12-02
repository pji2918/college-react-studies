export default function CreateErrorMessage({ message }: { message: string }) {
    // Source - https://stackoverflow.com/a/56727348
    // Posted by Ido Cohen, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-12-02, License - CC BY-SA 4.0

    const addLineBreak = (str: string) =>
        str.split("\n").map((subStr) => {
            return (
                <>
                    {subStr}
                    <br />
                </>
            );
        });

    return (
        <div className="w-full alert alert-error alert-soft alert-vertical">
            <p>{addLineBreak(message)}</p>
        </div>
    );
}
