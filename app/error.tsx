"use client";

interface Props {
  error: Error;
  reset: () => void;
}

const ErrorNotes = ({ error, reset }: Props) => {
  console.log("error", error);

  return (
    <div>
      <p>Ooops... Some error</p>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default ErrorNotes;
