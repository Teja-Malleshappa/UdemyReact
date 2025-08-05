import { useFormStatus } from "react-dom";

const Submit = () => {
  const { pending } = useFormStatus();

  return (
    <p className="actions">
      <button type="submit" disabled={pending}>
        {pending ? "Submiting th form..." : "Submit"}
      </button>
    </p>
  );
};

export default Submit;
