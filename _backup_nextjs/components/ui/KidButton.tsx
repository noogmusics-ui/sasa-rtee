import { cn } from "@/lib/utils";
import React from "react";

interface KidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "success";
    size?: "default" | "lg" | "xl";
    icon?: React.ReactNode;
}

export function KidButton({
    className,
    variant = "primary",
    size = "default",
    icon,
    children,
    ...props
}: KidButtonProps) {
    const baseStyles = "rounded-3xl font-bold shadow-md transform transition-all hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-crayon-blue text-white border-b-4 border-teal-600 hover:bg-teal-400",
        secondary: "bg-white text-pencil-black border-2 border-gray-200 hover:border-crayon-blue",
        success: "bg-crayon-green text-teal-900 border-b-4 border-teal-500 hover:bg-teal-200",
    };

    const sizes = {
        default: "py-3 px-6 text-lg",
        lg: "py-4 px-8 text-xl",
        xl: "py-6 px-10 text-2xl",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {icon && <span className="text-1.2em">{icon}</span>}
            {children}
        </button>
    );
}
