



function Spinner() {
    return (
        <div className="flex items-center justify-center gap-2 text-white">
            <span className="text-2xl font-semibold tracking-wide">
                Loading
            </span>

            <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0ms]"></span>
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:150ms]"></span>
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:300ms]"></span>
            </div>
        </div>
    );
}

export default Spinner;