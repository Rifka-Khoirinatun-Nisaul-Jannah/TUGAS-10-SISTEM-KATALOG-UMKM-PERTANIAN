
import { fetchPaginatedProducts } from './api_service.js';

// State aplikasi
let currentPage = 1;
const perPage = 5;
let currentSearch = '';

// Mengambil elemen HTML
const tbodyEl = document.getElementById('user-product-tbody');
const searchInput = document.getElementById('user-search-input');
const pageInfoEl = document.getElementById('user-pagination-info');
const btnPrev = document.getElementById('user-btn-prev');
const btnNext = document.getElementById('user-btn-next');

// Mengambil dan menampilkan data produk
const loadCatalog = () => {
    fetchPaginatedProducts(currentPage, perPage, currentSearch)
        .then((envelope) => {
            const items = envelope.data || [];
            const meta = envelope.pagination;

            tbodyEl.innerHTML = '';

            if (items.length === 0) {
                tbodyEl.innerHTML = `
                    <tr>
                        <td colspan="4">
                            Tidak ada produk ditemukan.
                        </td>
                    </tr>
                `;
            } else {
                items.forEach((item) => {
                    const tr = document.createElement('tr');

                    tr.innerHTML = `
                        <td>#${item.id}</td>
                        <td>${item.name}</td>
                        <td>
                            <span class="badge">
                                ${item.category || 'Tanpa Kategori'}
                            </span>
                        </td>
                        <td>Rp ${Number(item.price).toLocaleString('id-ID')}</td>
                    `;

                    tbodyEl.appendChild(tr);
                });
            }

            if (meta) {
                pageInfoEl.textContent =
                    `Halaman ${meta.current_page} dari ${meta.total_pages || 1} ` +
                    `(Total: ${meta.total_items} produk)`;

                btnPrev.disabled = meta.current_page <= 1;
                btnNext.disabled = meta.current_page >= meta.total_pages;
            }
        })
        .catch((err) => {
            tbodyEl.innerHTML = `
                <tr>
                    <td colspan="4" style="color: red;">
                        Gagal mengambil data: ${err.message}
                    </td>
                </tr>
            `;
        });
};

// Pencarian produk
document.getElementById('user-btn-search').addEventListener('click', () => {
    currentSearch = searchInput.value;
    currentPage = 1;
    loadCatalog();
});

// Reset pencarian
document.getElementById('user-btn-reset').addEventListener('click', () => {
    searchInput.value = '';
    currentSearch = '';
    currentPage = 1;
    loadCatalog();
});

// Halaman sebelumnya
btnPrev.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        loadCatalog();
    }
});

// Halaman berikutnya
btnNext.addEventListener('click', () => {
    currentPage++;
    loadCatalog();
});

// Memuat katalog saat halaman dibuka
loadCatalog();
