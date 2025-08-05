import { useState } from "react";
import { CONCEPT_NAMES } from "../data";
import ConceptButton from "./ConceptButton";
import { EXAMPLES } from "../data";
import Section from "./Section";

const Examples = () => {
  const [selectedConcept, setSelectedConcept] = useState();
  const { title, description, code } = EXAMPLES[selectedConcept] ?? {};

  const handleClick = (conceptName) => {
    setSelectedConcept(conceptName.toLowerCase());
  };

  let tabContent = <p>Please select concept</p>;

  if (selectedConcept) {
    tabContent = (
      <>
        <h3>{title}</h3>
        <p>{description}</p>
        <code>{code}</code>
      </>
    );
  }

  return (
    <Section
      title="Examples"
      id="examples"
      wrapperElement="menu"
      tabContent={<div id="tab-content">{tabContent}</div>}
    >
      <menu>
        {CONCEPT_NAMES?.map((conceptName) => (
          <ConceptButton
            key={conceptName}
            onSelect={() => handleClick(conceptName)}
            isActive={selectedConcept === conceptName.toLowerCase()}
          >
            {conceptName}
          </ConceptButton>
        ))}
      </menu>
    </Section>
  );
};

export default Examples;
