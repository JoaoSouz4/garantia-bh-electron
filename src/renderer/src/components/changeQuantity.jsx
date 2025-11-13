export function ChangeQuantity({char, func, label}){
    return (
        <div className = 'flex items-center gap-2'>
            <label className = 'text-xs text-white'>{label}</label>
            <button
                onClick={func}
                className = 'cursor-pointer hover:bg-slate-300 rounded-full w-[1.3rem] h-[1.3rem] flex items-center justify-center bg-white text-blue-600'
            >
                {char}
            </button>
        </div>
    )
}