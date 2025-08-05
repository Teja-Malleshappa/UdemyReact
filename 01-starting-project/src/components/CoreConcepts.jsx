import { CORE_CONCEPTS } from "../data";
import CoreConceptCard from "./CoreConceptCard";
import Section from "./Section";

const CoreConcepts = () => {
  return (
    <Section title="Core Concepts" id="core-concepts" claslName="something">
      <ul>
        {CORE_CONCEPTS?.map((concept) => (
          <CoreConceptCard key={concept.title} {...concept} />
        ))}
      </ul>
    </Section>
  );
};

export default CoreConcepts;
