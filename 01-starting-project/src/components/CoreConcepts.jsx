import { CORE_CONCEPTS } from "../data";
import CoreConceptCard from "./CoreConceptCard";

const CoreConcepts = () => {
  return (
    <main id="core-concepts">
      <h2>Core Concepts</h2>
      <ul>
        {CORE_CONCEPTS?.map((concept) => (
          <CoreConceptCard key={concept.title} {...concept} />
        ))}
      </ul>
    </main>
  );
};

export default CoreConcepts;
