const Section = ({
  children,
  className = "",
  as: Component = "section",
}) => {
  return (
    <Component className={`py-16 md:py-24 ${className}`}>
      {children}
    </Component>
  );
};

export default Section;