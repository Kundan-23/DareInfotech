import { cn } from "@/lib/utils";

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    as?: React.ElementType;
}

export function Grid({ children, className, as: Component = "div", ...props }: GridProps) {
    return (
        <Component
            className={cn(
                "grid grid-cols-4 md:grid-cols-12 gap-x-4 md:gap-x-6 w-full max-w-[1440px] mx-auto px-4 md:px-10",
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
}
