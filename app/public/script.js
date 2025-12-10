async function fetchPeople(){
const res = await fetch('/api/personas');
const data = await res.json();
const tbody = document.querySelector('#people-table tbody');
tbody.innerHTML = '';
data.forEach(p => {
const tr = document.createElement('tr');
tr.innerHTML = `<td>${p.id}</td><td>${p.nombre}</td><td>${p.edad}</td><td>${p.ciudad}</td>`;
tbody.appendChild(tr);
});
}


fetchPeople().catch(err => console.error(err));