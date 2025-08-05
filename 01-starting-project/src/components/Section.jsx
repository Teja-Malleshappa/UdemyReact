const Section = ({ children, title, wrapperElement = "main", tabContent, ...props }) => {
  //rest operator in parametr do -> id="core-cencpect" className="something" -> convert these individual to object ->
  // { id: "core-concept", className: "something" } =>

//  I am sending the warpper element throught props which is wrapperElement but since we can use wrapperElement 
// as it name for the identifier it search for that which is not so to make that as element we give that pascal casing which is WrpperElement and use that to wrapa
  const WrapperElement = wrapperElement;

  return (
    <WrapperElement {...props}>
      {/* in here that props object is now spreaded as { id: "core-concept", className: "something" } -> id="core-concept" className="something" */}
      <h2>{title}</h2>
      {children}
     </WrapperElement>
  );
};

export default Section;
