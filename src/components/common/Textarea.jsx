export default function Textarea({ className = '', ...props }) {
  return (
    <textarea
      className={`w-full border border-border rounded-lg px-3.5 py-2.5 text-sm resize-none
        bg-white placeholder:text-neutral-400
        focus:border-accent focus:ring-0 focus:outline-none
        transition-colors font-[inherit] ${className}`}
      {...props}
    />
  )
}
