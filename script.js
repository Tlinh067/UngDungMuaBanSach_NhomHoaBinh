/* --- 1. DỮ LIỆU SÁCH --- */
const booksData = [
     { id: 1, title: "Hoàng Tử Bé", author: "Antoine de Saint-Exupéry", category: "van-hoc", price: "75.000đ", oldPrice: "90.000đ", img: "https://bizweb.dktcdn.net/thumb/1024x1024/100/413/485/products/z2734797313195-787379efe19cb5b122d19bf005ca1630.jpg?v=1630749448437" },
    { id: 2, title: "Nhà Giả Kim", author: "Paulo Coelho", category: "van-hoc", price: "68.000đ", oldPrice: "85.000đ", img: "https://baocantho.com.vn/image/news/2017/20170107/fckimage/40361498129094_102.jpg" },
    { id: 3, title: "Rừng Na Uy", author: "Murakami Haruki", category: "tieu-thuyet", price: "95.000đ", oldPrice: "120.000đ", img: "https://upload.wikimedia.org/wikipedia/vi/2/28/Norwegian-wood_poster.jpg" },
    { id: 4, title: "Harry Potter và Hòn Đá Phù Thủy", author: "J.K. Rowling", category: "tieu-thuyet", price: "150.000đ", oldPrice: "180.000đ", img: "https://www.nxbtre.com.vn/Images/Book/nxbtre_full_21542017_035423.jpg" },
    { id: 5, title: "Không Gia Đình", author: "Hector Malot", category: "van-hoc", price: "98.000đ", oldPrice: "125.000đ", img: "https://product.hstatic.net/200000663439/product/5nfwwyz_ea84846732dd4aaab3950697a07f9ec8.jpeg" },
    { id: 6, title: "Hai Số Phận", author: "Jeffrey Archer", category: "tieu-thuyet", price: "110.000đ", oldPrice: "140.000đ", img: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1553071536i/44545654.jpg" },
    { id: 7, title: "Mắt Biếc", author: "Nguyễn Nhật Ánh", category: "van-hoc", price: "88.000đ", oldPrice: "110.000đ", img: "https://cdn-images.vtv.vn/2019/7/9/main-1562640801939438271170.jpg" },
    { id: 8, title: "Chiến Binh Cầu Vồng", author: "Andrea Hirata", category: "van-hoc", price: "105.000đ", oldPrice: "130.000đ", img: "https://dtv-ebook.com.vn/images/truyen-online/ebook-chien-binh-cau-vong-prc-pdf-epub.jpg" },
    { id: 9, title: "Đắc Nhân Tâm", author: "Dale Carnegie", category: "ky-nang", price: "88.000đ", oldPrice: "110.000đ", img: "https://nhasachmienphi.com/wp-content/uploads/dac-nhan-tam.jpg" },
    { id: 10, title: "Cha Giàu Cha Nghèo", author: "Robert Kiyosaki", category: "kinh-te", price: "120.000đ", oldPrice: "150.000đ", img: "https://bookfun.vn/wp-content/uploads/2024/10/cha-giau-cha-ngheo.jpg" },
    { id: 11, title: "Tư Duy Nhanh Và Chậm", author: "Daniel Kahneman", category: "kinh-te", price: "185.000đ", oldPrice: "220.000đ", img: "https://bizweb.dktcdn.net/thumb/grande/100/197/269/products/462558750-1083111936819329-1957541486232979466-n.png?v=1730363480047" },
    { id: 12, title: "Tuổi Trẻ Đáng Giá Bao Nhiêu", author: "Rosie Nguyễn", category: "ky-nang", price: "72.000đ", oldPrice: "90.000đ", img: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1495635816i/32521178.jpg" },
    { id: 13, title: "Nhà Đầu Tư Thông Minh", author: "Benjamin Graham", category: "kinh-te", price: "199.000đ", oldPrice: "250.000đ", img: "https://cophieux.com/wp-content/uploads/2017/06/Nha-dau-tu-thong-minh-Benjamin-Graham.jpg" },
    { id: 14, title: "Quẳng Gánh Lo Đi Và Vui Sống", author: "Dale Carnegie", category: "ky-nang", price: "80.000đ", oldPrice: "100.000đ", img: "https://product.hstatic.net/200000900535/product/quang_ganh_lo_di_-_bia_1_95b71c730e53433687662d99e3ba9e50.jpg" },
    { id: 15, title: "Dế Mèn Phiêu Lưu Ký", author: "Tô Hoài", category: "thieu-nhi", price: "50.000đ", oldPrice: "60.000đ", img: "https://media.metaisach.com/2025/05/de-men-phieu-luu-ky-1dbcb657.jpeg" },
    { id: 16, title: "Kính Vạn Hoa", author: "Nguyễn Nhật Ánh", category: "thieu-nhi", price: "65.000đ", oldPrice: "80.000đ", img: "https://www.cgv.vn/media/catalog/product/cache/1/image/c5f0a1eff4c394a251036189ccddaacd/3/5/350x495-kvh.jpg" },
    { id: 17, title: "Thám Tử Lừng Danh Conan", author: "Gosho Aoyama", category: "thieu-nhi", price: "25.000đ", oldPrice: "25.000đ", img: "https://product.hstatic.net/1000376556/product/tham_tu_lung_danh_conan_tap_30_ban_nang_cap_bia_34c008e497b04e52a78f8835d27bf121_1024x1024.jpg" },
    { id: 18, title: "Doraemon - Tuyển Tập", author: "Fujiko F. Fujio", category: "thieu-nhi", price: "45.000đ", oldPrice: "50.000đ", img: "https://product.hstatic.net/200000343865/product/1_ed055f5f67b541fb9f6ebe4f98cad804_2e624c13df1844809766bad152766d02_master.jpg" },
    { id: 19, title: "Vũ Trụ", author: "Carl Sagan", category: "khoa-hoc", price: "180.000đ", oldPrice: "220.000đ", img: "https://www.netabooks.vn/Data/Sites/1/Product/687/vu-tru-carl-sagan.jpg" },
    { id: 20, title: "Sapiens - Lược Sử Loài Người", author: "Yuval Noah Harari", category: "lich-su", price: "155.000đ", oldPrice: "199.000đ", img: "https://cdn1.fahasa.com/media/catalog/product/7/1/713jiomo3ul.jpg" },
    { id: 21, title: "Lược Sử Thời Gian", author: "Stephen Hawking", category: "khoa-hoc", price: "140.000đ", oldPrice: "175.000đ", img: "https://upload.wikimedia.org/wikipedia/vi/6/6f/L%C6%B0%E1%BB%A3c_s%E1%BB%AD_th%E1%BB%9Di_gian.jpg" },
    { id: 22, title: "Gen - Lịch Sử Tương Lai", author: "Siddhartha Mukherjee", category: "khoa-hoc", price: "165.000đ", oldPrice: "190.000đ", img: "https://pos.nvncdn.com/fd5775-40602/ps/20191108_kAhmjNuwtBcSL97OpGbHNvR6.jpg?v=1676154941" },
    { id: 23, title: "Súng, Vi Trùng Và Thép", author: "Jared Diamond", category: "lich-su", price: "190.000đ", oldPrice: "230.000đ", img: "https://upload.wikimedia.org/wikipedia/vi/2/29/S%C3%BAng%2C_Vi_tr%C3%B9ng_v%C3%A0_Th%C3%A9p_b%C3%ACa_s%C3%A1ch.png" },
    { id: 24, title: "Câu Chuyện Nghệ Thuật", author: "E.H. Gombrich", category: "nghe-thuat", price: "450.000đ", oldPrice: "550.000đ", img: "https://pos.nvncdn.com/fd5775-40602/ps/20240115_ZLZ4umDGoo.png" },
    { id: 25, title: "Lối Sống Tối Giản Của Người Nhật", author: "Sasaki Fumio", category: "ky-nang", price: "60.000đ", oldPrice: "75.000đ", img: "https://cdn.hstatic.net/products/200000900535/loi_song_toi_gian_cua_nguoi_nhat_-_bia_1__tb_2025__93f9f9855b114093b404bf145e0be656.jpg" },
    { id: 26, title: "Cây Cam Ngọt Của Tôi", author: "José Mauro", category: "van-hoc", price: "82.000đ", oldPrice: "108.000đ", img: "https://sachnhanam.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/20220419011941/275249391_489759975948245_4807283355582626488_n.jpg" },
    { id: 27, title: "Búp Sen Xanh", author: "Sơn Tùng", category: "lich-su", price: "90.000đ", oldPrice: "115.000đ", img: "https://hiu.vn/wp-content/uploads/2022/04/HCM-BupSenXanh.jpg" },
    { id: 28, title: "Đại Việt Sử Ký Toàn Thư", author: "Nhiều Tác Giả", category: "lich-su", price: "300.000đ", oldPrice: "450.000đ", img: "https://isach.info/images/story/cover/dai_viet_su_ky_toan_thu.jpg" },
    { id: 29, title: "Code Dạo Ký Sự", author: "Phạm Huy Hoàng", category: "khoa-hoc", price: "110.000đ", oldPrice: "135.000đ", img: "https://product.hstatic.net/200000319289/product/cdks1_f715330b407a4ec3accf8ebfe77cb14c_b7ba3d930db14b30965cae0191848bf8_master.jpg" },
    { id: 30, title: "Thế Giới Phẳng", author: "Thomas Friedman", category: "kinh-te", price: "210.000đ", oldPrice: "260.000đ", img: "https://ebookvie.com/wp-content/uploads/2023/12/35179716314_24b72901a9_b.jpg" }
];

const categoryNames = {
    'all': 'Tất cả sản phẩm',
    'bestseller': 'Sách Bán Chạy',
    'new': 'Sách Mới Tuyển Chọn',
    'van-hoc': 'Văn Học',
    'tieu-thuyet': 'Tiểu Thuyết',
    'kinh-te': 'Kinh Tế',
    'ky-nang': 'Kỹ Năng Sống',
    'thieu-nhi': 'Truyện Thiếu Nhi',
    'lich-su': 'Lịch Sử',
    'khoa-hoc': 'Khoa Học',
    'nghe-thuat': 'Nghệ Thuật'
};

/* --- 2. QUẢN LÝ GIỎ HÀNG --- */
let cart = []; 

function parsePrice(priceStr) {
    return parseInt(priceStr.replace(/\./g, '').replace('đ', ''));
}

function formatPrice(price) {
    return price.toLocaleString('vi-VN') + 'đ';
}

function showToast(message) {
    const x = document.getElementById("toast");
    x.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
    x.className = "show";
    setTimeout(function(){ x.className = x.className.replace("show", ""); }, 3000);
}

function addToCart(event, bookId) {
    event.stopPropagation(); 
    
    const book = booksData.find(b => b.id === bookId);
    if (!book) return;

    const existingItem = cart.find(item => item.id === bookId);
    if (existingItem) {
        existingItem.quantity++; 
    } else {
        cart.push({ ...book, quantity: 1 });
    }

    updateCartUI();
    
    const cartIcon = document.querySelector('.action-item.cart .icon-wrap');
    cartIcon.style.transform = "scale(1.2)";
    setTimeout(() => cartIcon.style.transform = "scale(1)", 200);

    showToast(`Đã thêm <strong>${book.title}</strong> vào giỏ!`);
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartUI();
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').innerText = totalCount;

    const cartBody = document.getElementById('cartBody');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalElement = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartBody.innerHTML = '<p style="text-align:center; margin:30px 0; color:#888; font-size:16px;">Giỏ hàng đang trống!</p>';
        cartFooter.style.display = 'none';
        return;
    }

    let totalPrice = 0;
    let html = '';

    cart.forEach(item => {
        const itemTotal = parsePrice(item.price) * item.quantity;
        totalPrice += itemTotal;

        html += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <span class="cart-item-title">${item.title}</span>
                    <span class="cart-item-price">${item.price} x ${item.quantity}</span>
                </div>
                <div class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fa-solid fa-trash"></i>
                </div>
            </div>
        `;
    });

    cartBody.innerHTML = html;
    cartTotalElement.innerText = formatPrice(totalPrice);
    cartFooter.style.display = 'flex';
}

/* --- 3. THANH TOÁN --- */
function openCheckoutModal() {
    closeModal('cartModal');
    let totalPrice = 0;
    cart.forEach(item => { totalPrice += parsePrice(item.price) * item.quantity; });
    document.getElementById('checkoutTotal').innerText = formatPrice(totalPrice);
    openModal('checkoutModal');
}

function processCheckout() {
    const name = document.getElementById('checkoutName').value;
    const phone = document.getElementById('checkoutPhone').value;
    const address = document.getElementById('checkoutAddress').value;

    if (!name || !phone || !address) {
        showToast("Vui lòng điền đủ thông tin!");
        return;
    }

    alert(`Cảm ơn ${name}!\nĐơn hàng sẽ được giao tới: ${address}.`);
    cart = [];
    updateCartUI();
    closeModal('checkoutModal');
    
    document.getElementById('checkoutName').value = '';
    document.getElementById('checkoutPhone').value = '';
    document.getElementById('checkoutAddress').value = '';
}

/* --- 4. RENDER DANH SÁCH SÁCH --- */
const productGrid = document.getElementById('productGrid');
const sectionTitle = document.getElementById('sectionTitle');
const currentCategoryName = document.getElementById('currentCategoryName');
const homeView = document.getElementById('homeView');
const sellView = document.getElementById('sellView');

function renderBooks(data) {
    productGrid.innerHTML = '';
    
    if(data.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px;">
                <i class="fa-solid fa-magnifying-glass" style="font-size: 40px; color: #ddd; margin-bottom: 20px;"></i>
                <p style="font-size: 18px; color: #666;">Không tìm thấy sách phù hợp.</p>
                <button onclick="loadHome()" style="margin-top:15px; padding: 10px 20px; background: #1e3a8a; color:white; border:none; border-radius:5px; cursor:pointer;">Quay lại</button>
            </div>`;
        return;
    }

    data.forEach(book => {
        const card = `
            <div class="product-card" onclick="alert('Xem chi tiết: ${book.title}')">
                <div class="card-img"><img src="${book.img}" alt="${book.title}"></div>
                <div class="card-info">
                    <div>
                        <h4>${book.title}</h4>
                        <p class="book-author"><i class="fa-solid fa-pen-nib"></i> ${book.author}</p>
                    </div>
                    <div class="card-footer">
                        <div class="price-box">
                            <span class="price">${book.price}</span>
                            <span class="old-price">${book.oldPrice}</span>
                        </div>
                        <button class="btn-add-cart" onclick="addToCart(event, ${book.id})" title="Thêm vào giỏ">
                            <i class="fa-solid fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            </div>`;
        productGrid.innerHTML += card;
    });
}

function removeVietnameseTones(str) {
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g,"a"); 
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g,"e"); 
    str = str.replace(/ì|í|ị|ỉ|ĩ/g,"i"); 
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g,"o"); 
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g,"u"); 
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g,"y"); 
    str = str.replace(/đ/g,"d");
    str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, "A");
    str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E");
    str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I");
    str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O");
    str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, "U");
    str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y");
    str = str.replace(/Đ/g, "D");
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
}

function loadHome() {
    homeView.style.display = 'block';
    sellView.style.display = 'none';
    sectionTitle.innerText = "Khuyến Nghị Nổi Bật";
    currentCategoryName.innerText = "Tất cả sản phẩm";
    document.getElementById('searchInput').value = ''; 
    renderBooks(booksData);
    window.scrollTo(0, 0);
}

function loadSellPage() {
    homeView.style.display = 'none';
    sellView.style.display = 'block';
    currentCategoryName.innerText = "Đăng bán sách cũ";
    window.scrollTo(0, 0);
}

function filterCategory(category) {
    homeView.style.display = 'block';
    sellView.style.display = 'none';
    sectionTitle.innerText = categoryNames[category] || 'Danh Mục';
    currentCategoryName.innerText = categoryNames[category];
    
    if (category === 'all' || category === 'bestseller') {
        renderBooks(booksData);
    } else if (category === 'new') {
        renderBooks(booksData.slice(-8)); 
    } else {
        const filtered = booksData.filter(b => b.category === category);
        renderBooks(filtered);
    }
}

function handleSearch() {
    const rawQuery = document.getElementById('searchInput').value.toLowerCase().trim();
    const query = removeVietnameseTones(rawQuery);

    if(!rawQuery) {
        loadHome();
        return;
    }

    homeView.style.display = 'block';
    sellView.style.display = 'none';
    
    const filtered = booksData.filter(book => {
        const bookTitle = removeVietnameseTones(book.title.toLowerCase());
        const bookAuthor = removeVietnameseTones(book.author.toLowerCase());
        return bookTitle.includes(query) || bookAuthor.includes(query);
    });

    sectionTitle.innerText = `Kết quả tìm kiếm: "${rawQuery}"`;
    currentCategoryName.innerText = "Tìm kiếm";
    renderBooks(filtered);
}

function handleEnter(event) {
    if (event.key === "Enter") handleSearch();
}

/* --- 5. SLIDER & MODAL --- */
let slideIndex = 1;
showSlides(slideIndex);
setInterval(() => { plusSlides(1); }, 6000); 

function plusSlides(n) { showSlides(slideIndex += n); }
function showSlides(n) {
    let i, slides = document.getElementsByClassName("slide");
    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        slides[i].classList.remove("active");
    }
    slides[slideIndex-1].style.display = "block";
    setTimeout(() => slides[slideIndex-1].classList.add("active"), 10);
}

function openModal(id) { document.getElementById(id).style.display = "block"; }
function closeModal(id) { document.getElementById(id).style.display = "none"; }
window.onclick = function(e) { if(e.target.classList.contains('modal')) e.target.style.display = "none"; }

function switchToRegister() { closeModal('loginModal'); openModal('registerModal'); }
function switchToLogin() { closeModal('registerModal'); closeModal('forgotModal'); openModal('loginModal'); }
function switchToForgot() { closeModal('loginModal'); openModal('forgotModal'); }

// Khởi chạy
loadHome();