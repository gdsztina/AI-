export default function Input({ className = '', ...props }) {
  return (
    <input
      className={`w-full border border-border rounded-lg px-3 py-2.5 text-sm
        bg-white placeholder:text-neutral-400
        focus:border-accent focus:ring-0 focus:outline-none
        transition-colors ${className}`}
      {...props}
    />
  )
}
