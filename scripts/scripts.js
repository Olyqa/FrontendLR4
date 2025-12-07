const adviceElement = document.getElementById("advice");
const reloadBtn = document.getElementById("reload-btn");

const getAdvice = () => {
  const result = fetch("https://api.adviceslip.com/advice");
  result
    .then((info) => {
      return info.json();
    })
    .then((data) => {
      console.log(data);
      adviceElement.innerHTML = data.slip.advice;
    })
    .catch((e) => {
      adviceElement.innerHTML = "Что-то пошло не так.";
    });
};

reloadBtn.onclick = getAdvice;

getAdvice();
