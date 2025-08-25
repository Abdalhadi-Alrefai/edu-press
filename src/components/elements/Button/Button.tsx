import '@/app/globals.css'

interface BtnProps { 
    buttonText : string,
    className ?: string
   onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
}
const Button = ({ buttonText, className , onClick}: BtnProps) => {
  return (
  <div className="move">
    <button
      type='submit'
      onClick={onClick}
      className={`${className} text-white bg-primary font-medium rounded-3xl py-3 px-6 cursor-pointer`}
    >
      {buttonText}
    </button>
    </div>
  )
}

export default Button
