document.getElementById('loginBtn').onclick = () => {
    const u = document.getElementById('user').value;
    const p = document.getElementById('pass').value;
    if (u === 'admin' && p === 'admin123') {
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('dashboardPage').classList.remove('hidden');
        loadIssues();
    } else {
        alert();
    }
};

let allData = [];


async function loadIssues() {
    const countLabel = document.getElementById('count');
    try {
        const res = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues');
        const data = await res.json();
        allData = Array.isArray(data) ? data : (data.data || []);


        if (allData.length === 0) {
            allData = generateMockData(50);
        }
        render(allData);
    } catch (error) {
        console.warn();
        allData = generateMockData(50);
        render(allData);
    }
}


function generateMockData(count) {
    const mock = [];
    for (let i = 1; i <= count; i++) {
        mock.push({
            id: i,
            title: "Fix Navigation Menu On Mobile Devices",
            description: "The navigation menu doesn't collapse properly on mobile devices..",
            priority: i % 3 === 0 ? "HIGH" : (i % 2 === 0 ? "MEDIUM" : "LOW"),
            status: i % 5 === 0 ? "closed" : "open",
            author: "john_doe",
            createdAt: "1/15/2024"
        });
    }
    return mock;
}


function render(data) {
    const countLabel = document.getElementById('count');
    const container = document.getElementById('container');

    countLabel.innerText = `${data.length} Issues`;

    container.innerHTML = data.map(i => `
        <div onclick="openModal('${i.id}')" class="issue-card ${i.status === 'open' ? 'border-open' : 'border-closed'} shadow-sm">
            <div class="flex justify-between items-start mb-6">
                <div class="p-2 rounded-xl ${i.status === 'open' ? 'bg-green-50 text-green-500' : 'bg-purple-50 text-purple-500'}">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"></path></svg>
                </div>
                <span class="text-[10px] font-black bg-gray-50 text-gray-400 px-3 py-1 rounded-lg uppercase">${i.priority}</span>
            </div>
            
            <h3 class="font-black text-gray-900 text-sm mb-2 leading-tight">${i.title}</h3>
            <p class="text-[11px] text-gray-400 mb-6 line-clamp-2">${i.description}</p>
            
            <div class="flex gap-2 mb-8">
                <span class="badge-custom bg-red-50 text-red-400 border-red-100">● BUG</span>
                <span class="badge-custom bg-yellow-50 text-yellow-500 border-yellow-100">● HELP WANTED</span>
            </div>
            
            <div class="pt-5 border-t border-gray-50 text-[10px] text-gray-400 font-bold">
                <p>#${i.id} by ${i.author}</p>
                <p class="text-gray-300 mt-1">${i.createdAt}</p>
            </div>
        </div>
    `).join('');
}


document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = (e) => {
        document.querySelector('.tab-btn.active').classList.remove('active');
        e.target.classList.add('active');
        const f = e.target.dataset.filter;
        render(f === 'All' ? allData : allData.filter(x => x.status === f));
    };
});