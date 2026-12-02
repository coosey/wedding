type HeartDoodleProps = {
  size?: number;
  strokeWidth?: number;
  color?: string;
  rotation?: number;
  className?: string;
};

export function HeartDoodle({
  size = 28,
  strokeWidth = 1.5,
  color = "#C98F96",
  rotation = 0,
  className,
}: HeartDoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `rotate(${rotation}deg)` }}
      aria-hidden="true"
    >
      <path
        d="M20 34 C16 29 4 21 5 12 C6 3 17 3 20 12 C24 3 35 4 35 13 C35 22 25 30 20 34Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
