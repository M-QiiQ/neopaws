interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  text?: string;
}

const sizeMap = {
  sm: "w-6 h-6",
  md: "w-10 h-10",
  lg: "w-16 h-16",
};

export function LoadingSpinner({ size = "md", text }: LoadingSpinnerProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3"
      data-ocid="loading_state"
    >
      <div className={`${sizeMap[size]} relative`}>
        <div
          className={`${sizeMap[size]} rounded-full border-4 border-muted animate-spin`}
          style={{ borderTopColor: "oklch(var(--primary))" }}
        />
        <span
          className="absolute inset-0 flex items-center justify-center text-lg"
          aria-hidden="true"
        >
          🐾
        </span>
      </div>
      {text && (
        <p className="text-sm font-display font-bold text-muted-foreground animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
}
