
import {
    fetchPaginatedProducts,
    createProductTransaction,
    deleteProductById,
    updateProductById
} from './api_service.js';

// State aplikasi frontend
let editingProductId = null;
let productCache = new Map();
let currentPage = 1;
const perPage = 5;
let currentSearch = '';

// Mengambil elemen HTML
const tbodyEl = document.getElementById('product-tbody');
const formEl = document.getElementById('transaction-form');
const feedbackEl = document.getElementById('feedback-msg');
const pageInfoEl = document.getElementById('pagination-info');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

// 1. Render Tabel Katalog dan Pagination
const loadCatalog = () => {
    fetchPaginatedProducts(currentPage, perPage, currentSearch)
        .then((envelope) => {
            const items = envelope.data || [];
            const meta = envelope.pagination;
            productCache.clear();

            tbodyEl.innerHTML = '';

            if (items.length === 0) {
                tbodyEl.innerHTML = `
                    <tr>
                        <td colspan="5">
                            Tidak ada data produk ditemukan.
                        </td>
                    </tr>
                `;
            } else {
                items.forEach((item) => {
                    productCache.set(String(item.id), item);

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
                        <td>
                            <button class="btn-edit" data-id="${item.id}">
                                Edit
                            </button>
                            <button class="btn-del" data-id="${item.id}">
                                Hapus
                            </button>
                        </td>
                    `;

                    tbodyEl.appendChild(tr);
                });
            }

            // Memperbarui informasi pagination
            if (meta) {
                pageInfoEl.textContent =
                    `Halaman ${meta.current_page} dari ${meta.total_pages || 1} ` +
                    `(Total: ${meta.total_items} item)`;

                btnPrev.disabled = meta.current_page <= 1;
                btnNext.disabled = meta.current_page >= meta.total_pages;
            }
        })
        .catch((err) => {
            tbodyEl.innerHTML = `
                <tr>
                    <td colspan="5" style="color: red;">
                        Gagal terhubung ke API: ${err.message}
                    </td>
                </tr>
            `;
        });
};

// Event untuk Tombol Edit
tbodyEl.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-edit')) {
        const id = e.target.getAttribute('data-id');
        const product = productCache.get(String(id));

        if (!product) {
            alert('Produk tidak ditemukan');
            return;
        }

        editingProductId = product.id;

        document.getElementById('category_name').value =
            product.category || '';

        document.getElementById('product_name').value =
            product.name;

        document.getElementById('price').value =
            product.price;

        formEl.querySelector('button[type="submit"]').textContent =
            'Update Produk (PUT)';

        feedbackEl.style.color = '#1e40af';
        feedbackEl.textContent =
            `Sedang mengedit produk ID #${product.id}`;

        formEl.scrollIntoView({ behavior: 'smooth' });
    }
});

// 2. Handler Submit Form Transaksi Multi-Tabel (POST) dan Update (PUT)
formEl.addEventListener('submit', (e) => {
    e.preventDefault();

    const categoryName = document.getElementById('category_name').value.trim();
    const productName = document.getElementById('product_name').value.trim();
    const price = Number(document.getElementById('price').value);

    // Jika sedang mengedit produk, jalankan PUT
    if (editingProductId !== null) {
        const payload = {
            name: productName,
            category_name: categoryName,
            price: price
        };

        updateProductById(editingProductId, payload)
            .then((res) => {
                feedbackEl.style.color = '#15803d';
                feedbackEl.textContent = `✔ ${res.message}`;

                editingProductId = null;
                formEl.reset();

                formEl.querySelector('button[type="submit"]').textContent =
                    'Simpan Transaksi (POST)';

                loadCatalog();
            })
            .catch((err) => {
                feedbackEl.style.color = '#dc2626';
                feedbackEl.textContent = `✖ ${err.message}`;
            });

    } else {
        // Jika tidak sedang mengedit, jalankan POST
        const payload = {
            category_name: categoryName,
            product_name: productName,
            price: price
        };

        createProductTransaction(payload)
            .then((res) => {
                feedbackEl.style.color = '#15803d';

                feedbackEl.textContent =
                    `✔ ${res.message} (ID Produk: #${res.data.id})`;

                formEl.reset();
                currentPage = 1;

                loadCatalog();
            })
            .catch((err) => {
                feedbackEl.style.color = '#dc2626';
                feedbackEl.textContent = `✖ Error Transaksi: ${err.message}`;
            });
    }
});


// 3. Event Delegation untuk Tombol Hapus (DELETE)
tbodyEl.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-del')) {
        const id = e.target.getAttribute('data-id');

        if (confirm(`Yakin ingin menghapus produk ID #${id}?`)) {
            deleteProductById(id)
                .then((res) => {
                    feedbackEl.style.color = '#15803d';
                    feedbackEl.textContent = `✔ ${res.message}`;

                    loadCatalog();
                })
                .catch((err) => {
                    feedbackEl.style.color = '#dc2626';
                    feedbackEl.textContent = `✖ ${err.message}`;
                });
        }
    }
});


// 4. Event Pencarian (GET)
document.getElementById('btn-search').addEventListener('click', () => {
    currentSearch = document.getElementById('search-input').value;
    currentPage = 1;

    loadCatalog();
});

// 5. Event Reset Pencarian
document.getElementById('btn-reset').addEventListener('click', () => {
    document.getElementById('search-input').value = '';

    currentSearch = '';
    currentPage = 1;

    loadCatalog();
});

// 6. Navigasi Halaman Sebelumnya
btnPrev.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        loadCatalog();
    }
});

// 7. Navigasi Halaman Berikutnya
btnNext.addEventListener('click', () => {
    currentPage++;
    loadCatalog();
});

// 8. Memuat Katalog Saat Halaman Dibuka
document.addEventListener('DOMContentLoaded', loadCatalog);
