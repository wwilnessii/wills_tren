// ========== 1. Firebase ==========
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDo8op9odxZwGxP1rn5qBxH0i_xHx1UTuM",
  authDomain: "wills-tren.firebaseapp.com",
  databaseURL: "https://wills-tren-default-rtdb.firebaseio.com",
  projectId: "wills-tren",
  storageBucket: "wills-tren.firebasestorage.app",
  messagingSenderId: "1039469199198",
  appId: "1:1039469199198:web:d38c2537525aa7e9f359cf"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
// ========== 2. Утилиты ==========
const datePicker = document.getElementById('datePicker');
function todayStr() { return new Date().toISOString().slice(0, 10); }
// ========== 3. Еда за день ==========
function renderMeals(list) {
  list = list || [];
  const tbody = document.querySelector('#foodTable tbody');
  tbody.innerHTML = '';
  let totCal = 0, totProt = 0, totFat = 0, totCarb = 0;

  list.forEach((item, idx) => {
    totCal += item.cal;
    totProt += item.prot;
    totFat += item.fat;
    totCarb += item.carb;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${item.grams}</td>
      <td>${item.cal}</td>
      <td>${item.prot}</td>
      <td>${item.fat}</td>
      <td>${item.carb}</td>
      <td><button data-idx="${idx}" class="del-btn">✕</button></td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('foodTotals').innerHTML = `
    <span>Итого: ${Math.round(totCal)} ккал</span>
    <span>Б: ${totProt.toFixed(1)} г</span>
    <span>Ж: ${totFat.toFixed(1)} г</span>
    <span>У: ${totCarb.toFixed(1)} г</span>
  `;

  tbody.querySelectorAll('.del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.idx);
      const date = datePicker.value || todayStr();
      db.ref('meals/' + date).once('value').then(snap => {
        const arr = snap.val() || [];
        arr.splice(i, 1);
        db.ref('meals/' + date).set(arr);
      });
    });
  });
}

function listenMeals() {
  const date = datePicker.value || todayStr();
  db.ref('meals/' + date).on('value', snap => renderMeals(snap.val()));
}

document.getElementById('addFoodBtn').addEventListener('click', () => {
  const name = document.getElementById('foodName').value.trim();
  const grams = Number(document.getElementById('foodGrams').value) || 0;
  const cal100 = Number(document.getElementById('foodCal').value) || 0;
  const prot100 = Number(document.getElementById('foodProt').value) || 0;
  const fat100 = Number(document.getElementById('foodFat').value) || 0;
  const carb100 = Number(document.getElementById('foodCarb').value) || 0;

  if (!name || grams <= 0) { alert('Введите название и граммы'); return; }

  const ratio = grams / 100;
  const item = {
    name, grams,
    cal: Math.round(cal100 * ratio),
    prot: Number((prot100 * ratio).toFixed(1)),
    fat: Number((fat100 * ratio).toFixed(1)),
    carb: Number((carb100 * ratio).toFixed(1))
  };

  const date = datePicker.value || todayStr();
  db.ref('meals/' + date).once('value').then(snap => {
    const arr = snap.val() || [];
    arr.push(item);
    db.ref('meals/' + date).set(arr);
  });

  ['foodName','foodGrams','foodCal','foodProt','foodFat','foodCarb']
    .forEach(id => document.getElementById(id).value = '');
  document.getElementById('foodGrams').value = 100;
});

// ========== 4. Конструктор блюд ==========
function addIngredientRow() {
  const div = document.createElement('div');
  div.className = 'ingredient-row';
  div.innerHTML = `
    <input type="text" placeholder="Ингредиент" class="ing-name">
    <input type="number" placeholder="г" class="ing-grams" value="100">
    <input type="number" placeholder="Ккал/100г" class="ing-cal">
    <input type="number" placeholder="Б/100г" class="ing-prot">
    <input type="number" placeholder="Ж/100г" class="ing-fat">
    <input type="number" placeholder="У/100г" class="ing-carb">
    <button class="ing-del">✕</button>
  `;
  document.getElementById('ingredientList').appendChild(div);
  div.querySelector('.ing-del').addEventListener('click', () => div.remove());
}

document.getElementById('addIngredientBtn').addEventListener('click', addIngredientRow);

document.getElementById(


const promises = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);

    promises.push(
      Promise.all([
        db.ref('meals/' + key).once('value'),
        db.ref('workouts/' + key).once('value')
      ]).then(([mealsSnap, workoutSnap]) => {
        const dayMeals = mealsSnap.val() || [];
        const cal = dayMeals.reduce((s, x) => s + x.cal, 0);
        const w = workoutSnap.val();
        const row = document.createElement('div');
        row.className = 'history-row';
        row.innerHTML = `<span>${key}</span>
          <span>${w ? labels[w] : '—'} ${Math.round(cal)} ккал</span>`;
        container.appendChild(row);
      })
    );
  }
}

// ========== 7. Запуск ==========
datePicker.value = todayStr();
datePicker.addEventListener('change', () => {
  listenMeals();
  listenWorkout();
});

listenMeals();
listenWorkout();
listenRecipes();
renderHistory();'saveRecipeBtn


').addEventListener('click', () => {
  const name = document.getElementById('recipeName').value.trim();
  const totalWeight = Number(document.getElementById('totalWeight').value) || 0;
  if (!name || totalWeight <= 0) { alert('Введите название и вес готового блюда'); return; }

  const ingredients = [];
  document.querySelectorAll('.ingredient-row').forEach(row => {
    const ing = {
      name: row.querySelector('.ing-name').value.trim(),
      grams: Number(row.querySelector('.ing-grams').value) || 0,
      cal100: Number(row.querySelector('.ing-cal').value) || 0,
      prot100: Number(row.querySelector('.ing-prot').value) || 0,
      fat100: Number(row.querySelector('.ing-fat').value) || 0,
      carb100: Number(row.querySelector('.ing-carb').value) || 0
    };
    if (ing.name && ing.grams > 0) ingredients.push(ing);
  });

  if (ingredients.length === 0) { alert('Добавьте хотя бы один ингредиент'); return; }

  const id = Date.now().toString();
  db.ref('recipes/' + id).set({ name, totalWeight, ingredients });
  alert('Блюдо сохранено');
  document.getElementById('recipeName').value = '';
  document.getElementById('totalWeight').value = '';
  document.getElementById('ingredientList').innerHTML = '';
});

// Загрузка списка рецептов в выпадающий список
function listenRecipes() {
  db.ref('recipes').on('value', snap => {
    const recipes = snap.val() || {};
    const select = document.getElementById('recipeSelect');
    select.innerHTML = '';
    Object.entries(recipes).forEach(([id, r]) => {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = r.name;
      select.appendChild(opt);
    });
  });
}

// Добавить блюдо в дневник
document.getElementById('eatRecipeBtn').addEventListener('click', () => {
  const id = document.getElementById('recipeSelect').value;
  const grams = Number(document.getElementById('recipeGrams').value) || 0;
  if (!id || grams <= 0) { alert('Выберите блюдо и введите граммы'); return; }

  db.ref('recipes/' + id).once('value').then(snap => {
    const r = snap.val();
    let totalCal = 0, totalProt = 0, totalFat = 0, totalCarb = 0;
    r.ingredients.forEach(ing => {
      const ratio = ing.grams / 100;
      totalCal += ing.cal100 * ratio;
      totalProt += ing.prot100 * ratio;
      totalFat += ing.fat100 * ratio;
      totalCarb += ing.carb100 * ratio;
    });
    const per100 = {
      cal: totalCal / r.totalWeight * 100,
      prot: totalProt / r.totalWeight * 100,
      fat: totalFat / r.totalWeight * 100,
      carb: totalCarb / r.totalWeight * 100
    };
    const ratio = grams / 100;
    const item = {
      name: r.name, grams,
      cal: Math.round(per100.cal * ratio),
      prot: Number((per100.prot * ratio).toFixed(1)),
      fat: Number((per100.fat * ratio).toFixed(1)),
      carb: Number((per100.carb * ratio).toFixed(1))
    };
    const date = datePicker.value || todayStr();
    db.ref('meals/' + date).once('value').then(s => {
      const arr = s.val() || [];
      arr.push(item);
      db.ref('meals/' + date).set(arr);
    });
  });
});

// ========== 5. Тренировка ==========
function listenWorkout() {
  const date = datePicker.value || todayStr();
  db.ref('workouts/' + date).on('value', snap => {
    const status = snap.val();
    const labels = { trained: '✓ Тренировка', rest: '○ Отдых', missed: '✗ Пропуск' };
    document.getElementById('workoutStatus').textContent =
      'Статус: ' + (status ? labels[status] : 'не отмечено');
    document.querySelectorAll('.workout-buttons button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.status === status);
    });
  });
}

document.querySelectorAll('.workout-buttons button').forEach(btn => {
  btn.addEventListener('click', () => {
    const date = datePicker.value || todayStr();
    db.ref('workouts/' + date).set(btn.dataset.status);
    renderHistory();
  });
});

// ========== 6. История ==========
function renderHistory() {
  const container = document.getElementById('history');
  container.innerHTML = '';
  const labels = { trained: '✓', rest: '○', missed: '✗' };