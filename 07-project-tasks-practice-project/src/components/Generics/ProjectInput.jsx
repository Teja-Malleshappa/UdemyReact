import { forwardRef } from "react";

const ProjectInput = forwardRef(({ label, isTextarea, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="uppercase text-base text-stone-500 font-semibold">
        {label}
      </label>
      {!isTextarea && (
        <input
          {...props}
          ref={ref}
          className="bg-gray-100 rounded-sm border-b-2 border-stone-300 p-1.5 outline-none indent-1 text-stone-600"
        />
      )}
      {isTextarea && (
        <textarea
          ref={ref}
          {...props}
          className="bg-gray-100 rounded-sm border-b-2 border-stone-300 p-1.5 outline-none indent-1 text-stone-600"
        />
      )}
    </div>
  );
});

export default ProjectInput;
