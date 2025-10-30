function ComponentC(){
     const messages = ["יום נפלא!", "בהצלחה בלימודים!", "תמשיכי ככה!"];
  let index = 0;

  function showMessage() {
    alert(messages[index]);
    index = (index + 1) % messages.length;
  }

  return (
    <div>
      <h2>הודעות מעודדות</h2>
      <button onClick={showMessage}>הצג הודעה</button>
    </div>
  );
}
export default ComponentC;