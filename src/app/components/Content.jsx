import Image from "next/image";

export const Content = ({ flexDirection, bgColor, imageUrl, children }) => {
  return (
    <div className={`h-[clamp(600px,100vh,1200px)] flex ${flexDirection}`}>
      <div className={`flex-1 ${bgColor}`}>{children}</div>
      <div className="flex-1 relative">
        <Image
          src={imageUrl}
          fill
          className="object-cover"
          alt="flowers with coffee"
        />
      </div>
    </div>
  );
};
