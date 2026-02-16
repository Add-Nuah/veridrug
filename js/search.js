import { db, collection, query, where, getDocs } from './firebase-config.js';

const searchInput = document.getElementById('verifyInput');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');

searchBtn.addEventListener('click', async () => {
    const code = searchInput.value.trim();
    resultDiv.innerHTML = "Searching...";

    const q = query(collection(db, "drugs"), where("verifyCode", "==", code));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        resultDiv.innerHTML = `<div class="p-4 bg-red-100 text-red-700 rounded-lg">Warning: Unverified or Fake Drug.</div>`;
    } else {
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            resultDiv.innerHTML = `
                <div class="p-6 bg-green-50 border border-green-200 rounded-lg">
                    <h3 class="text-green-800 font-bold text-xl">Authentic Medication</h3>
                    <p class="mt-2 text-slate-700"><strong>Name:</strong> ${data.name}</p>
                    <p class="text-slate-700"><strong>Batch Number:</strong> ${data.batch}</p>
                    <p class="text-slate-700"><strong>Status:</strong> ${data.status}</p>
                </div>
            `;
        });
    }
});