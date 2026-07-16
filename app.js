/* ===== Column Definitions ===== */
const COLUMNS = [
  { id: 'new', title: 'Mới liên hệ' },
  { id: 'consulting', title: 'Đang tư vấn' },
  { id: 'quoted', title: 'Đã báo giá' },
  { id: 'closed', title: 'Đã chốt' },
  { id: 'paid', title: 'Đã thanh toán' },
];

/* ===== Sample Data ===== */
let customers = [
  {
    id: 1, name: 'Chị Lan Anh', phone: '0901234456', status: 'new',
    note: 'Quan tâm Landing Page quán trà sữa, ngân sách 5 triệu',
    email: 'lananh.tea@gmail.com', source: 'Facebook',
    contactDate: daysAgo(1),
    revenue: 0,
    history: [
      { date: daysAgo(1), text: 'Inbox hỏi giá Landing Page cho quán trà sữa mới mở tại Q.1' },
    ],
  },
  {
    id: 2, name: 'Anh Đức Huy', phone: '0912345678', status: 'new',
    note: 'Cần website bán hàng thời trang, ngân sách 12 triệu',
    email: 'duchuy.fashion@gmail.com', source: 'Zalo',
    contactDate: daysAgo(2),
    revenue: 0,
    history: [
      { date: daysAgo(2), text: 'Nhắn Zalo hỏi website bán hàng online, cần tích hợp thanh toán' },
    ],
  },
  {
    id: 3, name: 'Chị Mai Phương', phone: '0938765123', status: 'new',
    note: 'Hỏi CRM quản lý spa, 3 chi nhánh',
    email: 'maiphuong.spa@yahoo.com', source: 'Giới thiệu',
    contactDate: daysAgo(3),
    revenue: 0,
    history: [
      { date: daysAgo(3), text: 'Được khách cũ giới thiệu, cần CRM quản lý lịch hẹn spa' },
    ],
  },
  {
    id: 4, name: 'Anh Tuấn Kiệt', phone: '0909876543', status: 'consulting',
    note: 'Template website nhà hàng, muốn xem demo trước',
    email: 'tuan.kiet@outlook.com', source: 'Website',
    contactDate: daysAgo(5),
    revenue: 0,
    history: [
      { date: daysAgo(5), text: 'Điền form trên website hỏi template nhà hàng' },
      { date: daysAgo(3), text: 'Gọi điện tư vấn, gửi link demo 3 mẫu template' },
    ],
  },
  {
    id: 5, name: 'Chị Thảo Nguyên', phone: '0987654321', status: 'consulting',
    note: 'Landing Page khóa học online, ngân sách 7 triệu',
    email: 'thaonguyen.edu@gmail.com', source: 'Facebook',
    contactDate: daysAgo(4),
    revenue: 0,
    history: [
      { date: daysAgo(4), text: 'Comment Facebook page hỏi giá Landing Page khóa học' },
      { date: daysAgo(2), text: 'Video call tư vấn, khách muốn có form đăng ký + countdown' },
    ],
  },
  {
    id: 6, name: 'Anh Bảo Long', phone: '0923456789', status: 'consulting',
    note: 'CRM cho salon tóc, cần nhắc lịch tự động qua Zalo',
    email: 'baolong.salon@gmail.com', source: 'Zalo',
    contactDate: daysAgo(6),
    revenue: 0,
    history: [
      { date: daysAgo(6), text: 'Nhắn Zalo hỏi CRM cho salon, 2 thợ + 1 lễ tân' },
      { date: daysAgo(4), text: 'Demo tính năng nhắc lịch, khách rất quan tâm' },
    ],
  },
  {
    id: 7, name: 'Anh Minh Tuấn', phone: '0915678789', status: 'quoted',
    note: 'Website doanh nghiệp, đã gửi báo giá 8 triệu',
    email: 'minhtuan.corp@gmail.com', source: 'Fiverr',
    contactDate: daysAgo(8),
    revenue: 0,
    history: [
      { date: daysAgo(8), text: 'Liên hệ qua Fiverr, cần website công ty logistics' },
      { date: daysAgo(5), text: 'Gửi báo giá chi tiết 8 triệu, bao gồm 5 trang + form liên hệ' },
    ],
  },
  {
    id: 8, name: 'Chị Hồng Nhung', phone: '0903456123', status: 'quoted',
    note: 'Landing Page sự kiện, báo giá 4.5 triệu',
    email: 'hongnhung.event@yahoo.com', source: 'Facebook',
    contactDate: daysAgo(10),
    revenue: 0,
    history: [
      { date: daysAgo(10), text: 'Inbox hỏi Landing Page cho sự kiện ra mắt sản phẩm' },
      { date: daysAgo(7), text: 'Gửi báo giá 4.5 triệu, deadline giao 5 ngày' },
    ],
  },
  {
    id: 9, name: 'Anh Quốc Bảo', phone: '0934567890', status: 'quoted',
    note: 'CRM freelancer, báo giá gói cơ bản 3 triệu/năm',
    email: 'quocbao.freelance@gmail.com', source: 'Giới thiệu',
    contactDate: daysAgo(9),
    revenue: 0,
    history: [
      { date: daysAgo(9), text: 'Freelancer thiết kế, cần CRM quản lý 20-30 khách/tháng' },
      { date: daysAgo(6), text: 'Gửi báo giá gói CRM cơ bản 3 triệu/năm' },
    ],
  },
  {
    id: 10, name: 'Chị Ngọc Trâm', phone: '0978123456', status: 'closed',
    note: 'Website spa & wellness, chốt gói 15 triệu',
    email: 'ngoctrarm.spa@gmail.com', source: 'Zalo',
    contactDate: daysAgo(12),
    revenue: 15000000,
    history: [
      { date: daysAgo(12), text: 'Nhắn Zalo hỏi website spa cao cấp tại Q.7' },
      { date: daysAgo(8), text: 'Gửi báo giá 15 triệu, bao gồm booking online' },
      { date: daysAgo(3), text: 'Khách chốt đơn, chuyển khoản 50% đặt cọc' },
    ],
  },
  {
    id: 11, name: 'Anh Phúc Thịnh', phone: '0908765432', status: 'closed',
    note: 'Landing Page khóa học, chốt 6 triệu',
    email: 'phucthinh.edu@outlook.com', source: 'Facebook',
    contactDate: daysAgo(14),
    revenue: 6000000,
    history: [
      { date: daysAgo(14), text: 'Inbox hỏi Landing Page cho khóa học lập trình' },
      { date: daysAgo(10), text: 'Báo giá 6 triệu, giao trong 4 ngày' },
      { date: daysAgo(5), text: 'Khách đồng ý, ký hợp đồng online' },
    ],
  },
  {
    id: 12, name: 'Chị Diệu Linh', phone: '0912345987', status: 'closed',
    note: 'Template blog cá nhân, chốt 2.5 triệu',
    email: 'dieulinh.blog@gmail.com', source: 'Website',
    contactDate: daysAgo(11),
    revenue: 2500000,
    history: [
      { date: daysAgo(11), text: 'Điền form website hỏi template blog' },
      { date: daysAgo(7), text: 'Gửi demo 2 mẫu, khách chọn mẫu B' },
      { date: daysAgo(4), text: 'Chốt đơn 2.5 triệu' },
    ],
  },
  {
    id: 13, name: 'Anh Hoàng Nam', phone: '0921987654', status: 'paid',
    note: 'Website công ty xây dựng, đã thanh toán 20 triệu',
    email: 'hoangnam.construction@gmail.com', source: 'Giới thiệu',
    contactDate: daysAgo(20),
    revenue: 20000000,
    history: [
      { date: daysAgo(20), text: 'Được giới thiệu bởi đối tác, cần website công ty xây dựng' },
      { date: daysAgo(15), text: 'Báo giá 20 triệu, 8 trang + gallery dự án' },
      { date: daysAgo(10), text: 'Chốt đơn, chuyển khoản 50%' },
      { date: daysAgo(2), text: 'Thanh toán nốt 50% còn lại, bàn giao website' },
    ],
  },
  {
    id: 14, name: 'Chị Thu Hà', phone: '0935678123', status: 'paid',
    note: 'CRM salon nails, đã thanh toán 5 triệu',
    email: 'thuha.nails@yahoo.com', source: 'Zalo',
    contactDate: daysAgo(18),
    revenue: 5000000,
    history: [
      { date: daysAgo(18), text: 'Nhắn Zalo hỏi CRM cho tiệm nails, 3 thợ' },
      { date: daysAgo(12), text: 'Demo CRM, báo giá 5 triệu setup + 500k/tháng' },
      { date: daysAgo(7), text: 'Chốt gói setup 5 triệu' },
      { date: daysAgo(1), text: 'Thanh toán đủ, bắt đầu triển khai' },
    ],
  },
  {
    id: 15, name: 'Anh Văn Đạt', phone: '0906543210', status: 'paid',
    note: 'Landing Page app mobile, đã thanh toán 7 triệu',
    email: 'vandat.app@gmail.com', source: 'Fiverr',
    contactDate: daysAgo(25),
    revenue: 7000000,
    history: [
      { date: daysAgo(25), text: 'Liên hệ Fiverr, cần Landing Page giới thiệu app fitness' },
      { date: daysAgo(18), text: 'Báo giá 7 triệu, thiết kế mobile-first' },
      { date: daysAgo(12), text: 'Chốt đơn, bắt đầu thiết kế' },
      { date: daysAgo(3), text: 'Bàn giao & thanh toán đủ 7 triệu' },
    ],
  },
];

let nextId = 16;
let draggedCardId = null;

/* ===== Helpers ===== */
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

function maskPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 7) return phone;
  const start = digits.slice(0, 3);
  const end = digits.slice(-3);
  return `${start}***${end}`;
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' ₫';
}

function isThisMonth(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const now = new Date();
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
}

function isThisWeek(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 7);
  return d >= weekAgo;
}

/* ===== Dashboard Stats ===== */
function updateStats() {
  const total = customers.length;
  const newThisWeek = customers.filter(c => isThisWeek(c.contactDate)).length;
  const closedCount = customers.filter(c => c.status === 'closed' || c.status === 'paid').length;
  const closeRate = total > 0 ? Math.round((closedCount / total) * 100) : 0;
  const revenue = customers
    .filter(c => {
      if (c.status !== 'paid' || !c.revenue) return false;
      const lastDate = c.history[c.history.length - 1]?.date || c.contactDate;
      return isThisMonth(lastDate);
    })
    .reduce((sum, c) => sum + c.revenue, 0);

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statNewWeek').textContent = newThisWeek;
  document.getElementById('statCloseRate').textContent = closeRate + '%';
  document.getElementById('statRevenue').textContent = formatCurrency(revenue);
}

/* ===== Render Kanban ===== */
function renderKanban() {
  const board = document.getElementById('kanbanBoard');
  board.innerHTML = '';

  COLUMNS.forEach(col => {
    const colCustomers = customers.filter(c => c.status === col.id);

    const column = document.createElement('div');
    column.className = 'kanban-column';
    column.dataset.status = col.id;

    column.innerHTML = `
      <div class="kanban-column__header">
        <span class="kanban-column__title">${col.title}</span>
        <span class="kanban-column__count">${colCustomers.length}</span>
      </div>
      <div class="kanban-column__body" data-status="${col.id}"></div>
    `;

    const body = column.querySelector('.kanban-column__body');
    colCustomers.forEach(customer => {
      body.appendChild(createCard(customer));
    });

    setupDropZone(body);
    board.appendChild(column);
  });

  updateStats();
}

function createCard(customer) {
  const card = document.createElement('div');
  card.className = 'customer-card';
  card.draggable = true;
  card.dataset.id = customer.id;

  card.innerHTML = `
    <div class="customer-card__name">${customer.name}</div>
    <div class="customer-card__phone">${maskPhone(customer.phone)}</div>
    <div class="customer-card__note">${customer.note}</div>
    <div class="customer-card__date">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
      ${formatDate(customer.contactDate)}
    </div>
  `;

  card.addEventListener('dragstart', onDragStart);
  card.addEventListener('dragend', onDragEnd);
  card.addEventListener('click', () => openDetailModal(customer.id));

  return card;
}

/* ===== Drag & Drop ===== */
function onDragStart(e) {
  draggedCardId = parseInt(e.target.dataset.id);
  e.target.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', draggedCardId);
}

function onDragEnd(e) {
  e.target.classList.remove('dragging');
  draggedCardId = null;
  document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
}

function setupDropZone(zone) {
  zone.addEventListener('dragover', e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    zone.classList.add('drag-over');
  });

  zone.addEventListener('dragleave', e => {
    if (!zone.contains(e.relatedTarget)) {
      zone.classList.remove('drag-over');
    }
  });

  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');

    const cardId = parseInt(e.dataTransfer.getData('text/plain'));
    const newStatus = zone.dataset.status;
    const customer = customers.find(c => c.id === cardId);

    if (customer && customer.status !== newStatus) {
      customer.status = newStatus;
      renderKanban();
    }
  });
}

/* ===== Detail Modal ===== */
function openDetailModal(id) {
  const customer = customers.find(c => c.id === id);
  if (!customer) return;

  const col = COLUMNS.find(c => c.id === customer.status);

  document.getElementById('modalTitle').textContent = customer.name;
  document.getElementById('modalBody').innerHTML = `
    <div class="detail-row">
      <span class="detail-label">Số điện thoại</span>
      <span class="detail-value">${maskPhone(customer.phone)}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Email</span>
      <span class="detail-value">${customer.email || '—'}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Nguồn khách</span>
      <span class="detail-value">${customer.source}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Trạng thái</span>
      <span class="detail-value">${col ? col.title : customer.status}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Ghi chú</span>
      <span class="detail-value">${customer.note}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Ngày liên hệ</span>
      <span class="detail-value">${formatDate(customer.contactDate)}</span>
    </div>
    ${customer.revenue > 0 ? `
    <div class="detail-row">
      <span class="detail-label">Giá trị</span>
      <span class="detail-value">${formatCurrency(customer.revenue)}</span>
    </div>` : ''}
    <div class="detail-row">
      <span class="detail-label">Lịch sử</span>
      <div class="detail-value">
        <div class="detail-history">
          ${customer.history.map(h => `
            <div class="detail-history__item">
              <div class="detail-history__date">${formatDate(h.date)}</div>
              ${h.text}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  document.getElementById('detailModal').classList.add('active');
  document.getElementById('detailModal').setAttribute('aria-hidden', 'false');
}

function closeDetailModal() {
  document.getElementById('detailModal').classList.remove('active');
  document.getElementById('detailModal').setAttribute('aria-hidden', 'true');
}

/* ===== Add Customer ===== */
function openAddModal() {
  document.getElementById('addForm').reset();
  document.getElementById('addModal').classList.add('active');
  document.getElementById('addModal').setAttribute('aria-hidden', 'false');
  document.getElementById('addName').focus();
}

function closeAddModal() {
  document.getElementById('addModal').classList.remove('active');
  document.getElementById('addModal').setAttribute('aria-hidden', 'true');
}

function handleAddCustomer(e) {
  e.preventDefault();

  const name = document.getElementById('addName').value.trim();
  const phone = document.getElementById('addPhone').value.trim();
  const email = document.getElementById('addEmail').value.trim();
  const source = document.getElementById('addSource').value;
  const note = document.getElementById('addNote').value.trim();

  if (!name || !phone) return;

  const today = new Date().toISOString().split('T')[0];

  customers.push({
    id: nextId++,
    name,
    phone,
    status: 'new',
    note: note || 'Khách hàng mới thêm',
    email,
    source,
    contactDate: today,
    revenue: 0,
    history: [
      { date: today, text: 'Thêm mới từ form demo' },
    ],
  });

  closeAddModal();
  renderKanban();
}

/* ===== Event Listeners ===== */
document.getElementById('btnAddCustomer').addEventListener('click', openAddModal);
document.getElementById('closeDetailModal').addEventListener('click', closeDetailModal);
document.getElementById('closeAddModal').addEventListener('click', closeAddModal);
document.getElementById('cancelAdd').addEventListener('click', closeAddModal);
document.getElementById('addForm').addEventListener('submit', handleAddCustomer);

document.getElementById('detailModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeDetailModal();
});

document.getElementById('addModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeAddModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeDetailModal();
    closeAddModal();
  }
});

/* ===== Init ===== */
renderKanban();
