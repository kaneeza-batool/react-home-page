// Warm-up: a plain variable changes in memory, but React never re-renders
function BrokenCounter() {
  let count = 0;
  return (
    <button
      type="button"
      className="btn btn-primary px-4"
      onClick={() => {
        count++;
        console.log(count);
      }}
    >
      {count}
    </button>
  );
}

export default BrokenCounter;
