
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const streamingButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-base font-bold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0 relative overflow-hidden group",
  {
    variants: {
      variant: {
        // Primary action buttons
        red: "bg-[#E53935] text-white hover:bg-[#D32F2F] hover:shadow-lg hover:shadow-red-500/25 hover:scale-105 active:scale-95",
        orange: "bg-[#FB8C00] text-white hover:bg-[#F57C00] hover:shadow-lg hover:shadow-orange-500/25 hover:scale-105 active:scale-95",
        green: "bg-[#43A047] text-white hover:bg-[#388E3C] hover:shadow-lg hover:shadow-green-500/25 hover:scale-105 active:scale-95",
        blue: "bg-[#1E88E5] text-white hover:bg-[#1976D2] hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105 active:scale-95",
        purple: "bg-[#8E24AA] text-white hover:bg-[#7B1FA2] hover:shadow-lg hover:shadow-purple-500/25 hover:scale-105 active:scale-95",
        
        // Secondary buttons
        light: "bg-slate-200 text-slate-900 hover:bg-white hover:shadow-lg hover:shadow-slate-500/10 hover:scale-102 active:scale-98",
        outline: "border-2 border-slate-600 text-slate-300 hover:border-slate-400 hover:text-white hover:bg-slate-800/50 hover:shadow-lg hover:shadow-slate-500/10",
        ghost: "text-slate-300 hover:bg-slate-800/80 hover:text-white hover:shadow-md",
        
        // Gradient variants for premium feel
        "red-gradient": "bg-gradient-to-r from-[#E53935] to-[#D32F2F] text-white hover:from-[#D32F2F] hover:to-[#C62828] hover:shadow-lg hover:shadow-red-500/30 hover:scale-105 active:scale-95",
        "orange-gradient": "bg-gradient-to-r from-[#FB8C00] to-[#F57C00] text-white hover:from-[#F57C00] hover:to-[#EF6C00] hover:shadow-lg hover:shadow-orange-500/30 hover:scale-105 active:scale-95",
        "purple-gradient": "bg-gradient-to-r from-[#8E24AA] to-[#7B1FA2] text-white hover:from-[#7B1FA2] hover:to-[#6A1B9A] hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105 active:scale-95",
      },
      size: {
        sm: "h-9 rounded-md px-4 text-sm font-semibold",
        default: "h-12 px-6 py-3",
        lg: "h-14 rounded-xl px-8 text-lg font-bold",
        xl: "h-16 rounded-xl px-10 text-xl font-bold",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "red",
      size: "default",
    },
  }
)

export interface StreamingButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof streamingButtonVariants> {
  asChild?: boolean
  loading?: boolean
  ripple?: boolean
}

const StreamingButton = React.forwardRef<HTMLButtonElement, StreamingButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, ripple = true, children, onClick, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    const [rippleEffect, setRippleEffect] = React.useState<{ x: number; y: number; id: number } | null>(null)

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (ripple && !loading) {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const id = Date.now()
        
        setRippleEffect({ x, y, id })
        setTimeout(() => setRippleEffect(null), 600)
      }
      
      if (onClick && !loading) {
        onClick(e)
      }
    }

    return (
      <Comp
        className={cn(streamingButtonVariants({ variant, size, className }))}
        ref={ref}
        onClick={handleClick}
        disabled={loading || props.disabled}
        {...props}
      >
        {/* Ripple Effect */}
        {rippleEffect && (
          <span
            className="absolute rounded-full bg-white/30 animate-ping pointer-events-none"
            style={{
              left: rippleEffect.x - 10,
              top: rippleEffect.y - 10,
              width: 20,
              height: 20,
            }}
          />
        )}
        
        {/* Loading State */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        )}
        
        {/* Shimmer Effect for Premium Buttons */}
        {(variant?.includes('gradient') || variant === 'purple') && (
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        )}
        
        {children}
      </Comp>
    )
  }
)
StreamingButton.displayName = "StreamingButton"

export { StreamingButton, streamingButtonVariants }
