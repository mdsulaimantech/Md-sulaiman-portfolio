
const Button = ({ btnTxt, className = '', children, ...props }) => {
  return (
    <button
      className={`px-5 py-6 bg-blue-950 text-amber-50 ${className}`}
      {...props}
    >
      {children ?? btnTxt}
    </button>
  )
}

export default Button