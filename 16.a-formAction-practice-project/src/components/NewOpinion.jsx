import { useActionState, use } from "react";
import { OpinionsContext } from "../store/opinions-context";
import Submit from "./Submit";

export function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);

  const handleOpinionAction = async (prevState, formData) => {
    const userName = formData.get("userName");
    const title = formData.get("title");
    const body = formData.get("body");

    let errors = [];

    if (userName === "") {
      errors.push("Enter the name");
    }

    if (title.length < 5) {
      errors.push("Title should be longer than 5 Char");
    }

    if (errors.length > 0) {
      return { errors, data: { userName, title, body } };
    }

    await addOpinion({ userName, title, body });

    return { errors: null };
  };

  const [formState, formAction] = useActionState(handleOpinionAction, {
    errors: null,
  });

  const { userName, title, body } = formState.data ?? {};

  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={formAction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input
              type="text"
              id="userName"
              name="userName"
              defaultValue={userName}
            />
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" defaultValue={title} />
          </p>
        </div>
        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea
            id="body"
            name="body"
            rows={5}
            defaultValue={body}
          ></textarea>
        </p>
        <ul className="errors">
          {formState.errors && formState.errors?.map((error) => <p>{error}</p>)}
        </ul>

       <Submit />
      </form>
    </div>
  );
}
