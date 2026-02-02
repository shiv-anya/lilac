export const Container = ({ children, className }) => {
  return (
    <div className={`w-[90%] max-w-[85vw] mx-auto h-full ${className}`}>
      {children}
    </div>
  );
};
