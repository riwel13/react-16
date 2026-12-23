import css from "./Feedbacks.module.css";

function Feedbacks({ mood, onMood }) {
  // handleMood = (e) => {
  //   const mood = e.target.dataset.mood;

  //   console.log(mood);

  //   onMood(mood);
  // };

  return (
    <div className={css.div}>
      <h2 className={css.h2}>Ваш настрій?</h2>
      <div className={css.list}>
        {mood.map((mood) => {
          return (
            <button
              type="button"
              key={mood}
              data-mood={mood}
              onClick={onMood}
            >
              {mood}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Feedbacks;
