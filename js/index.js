// элементы в DOM можно получить при помощи функции querySelector
const fruitsList = document.querySelector('.fruits__list'); // список карточек
const shuffleButton = document.querySelector('.shuffle__btn'); // кнопка перемешивания
const filterButton = document.querySelector('.filter__btn'); // кнопка фильтрации
const sortKindLabel = document.querySelector('.sort__kind'); // поле с названием сортировки
const sortTimeLabel = document.querySelector('.sort__time'); // поле с временем сортировки
const sortChangeButton = document.querySelector('.sort__change__btn'); // кнопка смены сортировки
const sortActionButton = document.querySelector('.sort__action__btn'); // кнопка сортировки
const kindInput = document.querySelector('.kind__input'); // поле с названием вида
const colorInput = document.querySelector('.color__input'); // поле с названием цвета
const weightInput = document.querySelector('.weight__input'); // поле с весом
const addActionButton = document.querySelector('.add__action__btn'); // кнопка добавления

// список фруктов в JSON формате
let fruitsJSON = `[
  {"kind": "Мангустин", "color": "фиолетовый", "weight": 13},
  {"kind": "Дуриан", "color": "зеленый", "weight": 35},
  {"kind": "Личи", "color": "розово-красный", "weight": 17},
  {"kind": "Карамбола", "color": "желтый", "weight": 28},
  {"kind": "Тамаринд", "color": "светло-коричневый", "weight": 22}
]`;

// преобразование JSON в объект JavaScript
let fruits = JSON.parse(fruitsJSON);

/*** ОТОБРАЖЕНИЕ ***/

// отрисовка карточек
const display = () => {
  // TODO: очищаем fruitsList от вложенных элементов,
  // чтобы заполнить актуальными данными из fruits

  const currentUl = document.querySelector('.fruits__list');

  currentUl.innerHTML = '';

  for (let i = 0; i < fruits.length; i++) {     
    // TODO: формируем новый элемент <li> при помощи document.createElement,
    // и добавляем в конец списка fruitsList при помощи document.appendChild   
    
    let colorStyle;

    switch (fruits[i]["color"]) {
      case "фиолетовый":
        colorStyle = "fruit_violet";
        break;
      case "зеленый":
        colorStyle = "fruit_green";
        break;
      case "розово-красный":
        colorStyle = "fruit_carmazin";
        break;
      case "желтый":
        colorStyle = "fruit_yellow";
        break;
      case "светло-коричневый":
        colorStyle = "fruit_lightbrown";
        break;
      default:
        colorStyle = "fruit_grey";
    }

    const newLi = document.createElement("li");

    newLi.className = "fruit__item " + colorStyle;
    newLi.innerHTML = `<div class="fruit__info">
              <div>index: ${i}</div>
              <div>kind: ${fruits[i]["kind"]}</div>
              <div>color: ${fruits[i]["color"]}</div>
              <div>weight (кг): ${fruits[i]["weight"]}</div>
            </div>`;    

    currentUl.appendChild(newLi);

    
  }
};

// первая отрисовка карточек
display();

/*** ПЕРЕМЕШИВАНИЕ ***/

// генерация случайного числа в заданном диапазоне
const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// перемешивание массива
const shuffleFruits = () => {
  let result = [];
  let oldIndex, newEl; 

  const fruitsCopy = fruits.slice();

  // ATTENTION: сейчас при клике вы запустите бесконечный цикл и браузер зависнет
  while (fruits.length > 0) {
    // TODO: допишите функцию перемешивания массива
    //
    // Подсказка: находим случайный элемент из fruits, используя getRandomInt
    // вырезаем его из fruits и вставляем в result.
    // ex.: [1, 2, 3], [] => [1, 3], [2] => [3], [2, 1] => [], [2, 1, 3]
    // (массив fruits будет уменьшатся, а result заполняться)

    oldIndex = getRandomInt(0, fruits.length - 1);
    newEl = fruits.splice(oldIndex, 1);
    result.push(newEl[0]);
  }

  fruits = result;

  let isShuffled = false;
  for (let i = 0; i < fruits.length; i++) {   
    if(fruits[i] != fruitsCopy[i])
    {
      isShuffled = true;
    }
  }
  if(!isShuffled)
  {
    alert('Извините, массив перемешать не удалось');
  }
  
};

shuffleButton.addEventListener('click', () => {
  shuffleFruits();
  display();
});

/*** ФИЛЬТРАЦИЯ ***/

// фильтрация массива
const filterFruits = () => {
  const filteredFruits = fruits.filter((item) => {
    // TODO: допишите функцию
    const maxWeight = parseInt(document.querySelector('.maxweight__input').value);
    const minWeight = parseInt(document.querySelector('.minweight__input').value);    
    if(isNaN(maxWeight) || isNaN(minWeight))
    {
      return(true);
    }
    else
    {
      return((item["weight"] >= minWeight) && (item["weight"] <= maxWeight));  
    }    
          
  });
  fruits = filteredFruits;

};

filterButton.addEventListener('click', () => {

  filterFruits();
  display();
});

/*** СОРТИРОВКА ***/

let sortKind = 'bubbleSort'; // инициализация состояния вида сортировки
let sortTime = '-'; // инициализация состояния времени сортировки

const comparationColor = (a, b) => {
  // TODO: допишите функцию сравнения двух элементов по цвету  
  let compareResult = a.localeCompare(b);
  return (compareResult == 1) ? true : false;

};



const sortAPI = {
  bubbleSort(arr, comparation) {
    // TODO: допишите функцию сортировки пузырьком
    const n = arr.length;
    for (let i = 0; i < n-1; i++) { 
      for (let j = 0; j < n-1-i; j++) { 
         if (comparation(arr[j]["color"], arr[j+1]["color"])) { 
             let temp = arr[j+1]; 
             arr[j+1] = arr[j]; 
             arr[j] = temp; 
         }
      }
    }      
  },

  quickSort(arr, comparation) {
    // TODO: допишите функцию быстрой сортировки
    let sortingArr = arr;    

    // функция обмена элементов
    function swap(items, firstIndex, secondIndex){
       const temp = items[firstIndex];
       items[firstIndex] = items[secondIndex];
       items[secondIndex] = temp;
    }

    // функция разделитель
    function partition(items, left, right) {
       var pivot = items[Math.floor((right + left) / 2)],
           i = left,
           j = right;
       while (i <= j) {
           while (comparation(pivot["color"], items[i]["color"])) {
               i++;
           }
           while (comparation(items[j]["color"], pivot["color"])) {
               j--;
           }
           if (i <= j) {
               swap(items, i, j);
               i++;
               j--;
           }
       }
       return i;
    }

    // алгоритм быстрой сортировки
    function doQuickSort(items, left, right) {
       var index;
       if (items.length > 1) {
           left = typeof left != "number" ? 0 : left;
           right = typeof right != "number" ? items.length - 1 : right;
           index = partition(items, left, right);
           if (left < index - 1) {
               doQuickSort(items, left, index - 1);
           }
           if (index < right) {
               doQuickSort(items, index, right);
           }
       }
       return items;
    }
    arr = doQuickSort(sortingArr);          
  },

  // выполняет сортировку и производит замер времени
  startSort(sort, arr, comparation) {
    const start = new Date().getTime();
    sort(arr, comparation);
    const end = new Date().getTime();
    sortTime = `${end - start} ms`;    
  },
};

// инициализация полей
sortKindLabel.textContent = sortKind;
sortTimeLabel.textContent = sortTime;

sortChangeButton.addEventListener('click', () => {
  // TODO: переключать значение sortKind между 'bubbleSort' / 'quickSort'
  if(sortKind == 'bubbleSort') {
    sortKind = 'quickSort';
  }
  else
  {
    sortKind = 'bubbleSort';
  }
  sortKindLabel.textContent = sortKind;

});

sortActionButton.addEventListener('click', () => {
  // TODO: вывести в sortTimeLabel значение 'sorting...'
  const sort = sortAPI[sortKind];
  sortAPI.startSort(sort, fruits, comparationColor);
  display();
  // TODO: вывести в sortTimeLabel значение sortTime
  document.querySelector('.sort__time').innerHTML = sortTime;
});

/*** ДОБАВИТЬ ФРУКТ ***/

addActionButton.addEventListener('click', () => {
  // TODO: создание и добавление нового фрукта в массив fruits
  // необходимые значения берем из kindInput, colorInput, weightInput
  const fruitKind = document.querySelector('.kind__input').value;
  const fruitColor = document.querySelector('.color__input').value;    
  const tempWeight = document.querySelector('.weight__input').value;    
  
  if ( (fruitKind.length == 0) || (fruitColor.length == 0) || (tempWeight.length == 0) )
  {
     alert('Для добавления фрукта все поля должны быть заполнены');
  }
  else
  {
      const fruitWeight = parseInt(tempWeight);
      if(isNaN(fruitWeight))
      {
        alert('Вес фрукта должен быть числом');
      }
      else
      {
        let newEl = [];
        newEl['kind'] = fruitKind;
        newEl['color'] = fruitColor;
        newEl['weight'] = fruitWeight;
        fruits.push(newEl);        
        document.querySelector('.kind__input').value = "";
        document.querySelector('.color__input').value = "";
        document.querySelector('.weight__input').value = "";
      }
  } 

  display();
});
