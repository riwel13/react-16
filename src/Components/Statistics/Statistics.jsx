
import css from "./Statistics.module.css";

function Statistics ({good, neutral, bad, total, positivePercentage}) {
  
    
  
    return (
      <ul className={css.ul}>
        <li key="1">добре: {good}</li>
        <li key="2">таке: {neutral}</li>
        <li key="3">сумно: {bad}</li>
        <li key="4">всього: {total()}</li>
        <li key="5">ви були щастливі: {positivePercentage()}%</li>
      </ul>
    );
  
}

export default Statistics;
