<template>
  <div class="p-4">
    <h5 class="fw-bold text-danger mb-3">Quản Lý Hóa Đơn</h5>

    <!-- Bộ Lọc -->
    <section class="card border rounded-3 mb-4">
      <div class="card-body p-4">
        <div class="d-flex align-items-center mb-3">
          <i class="bi bi-funnel me-2"></i>
          <strong>Bộ Lọc</strong>
        </div>

        <div class="row g-3 align-items-end">
          <div class="col-md-3">
            <label class="form-label fw-semibold">Mã hóa đơn</label>
            <input type="text" v-model="filterMaHD" class="form-control rounded-3" placeholder="Nhập mã hóa đơn" />
          </div>

          <div class="col-md-3">
            <label class="form-label fw-semibold">Ngày Bắt Đầu</label>
            <input type="date" v-model="filterNgayBD" class="form-control rounded-3" />
          </div>

          <div class="col-md-3">
            <label class="form-label fw-semibold">Ngày Kết Thúc</label>
            <input type="date" v-model="filterNgayKT" class="form-control rounded-3" />
          </div>

          <div class="col-md-3">
            <label class="form-label fw-semibold">Loại Đơn</label>
            <select v-model="filterLoaiDon" class="form-select rounded-3">
              <option disabled value="">Loại Đơn</option>
              <option>Tại cửa hàng</option>
              <option>Online</option>
            </select>
          </div>

          <div class="col-12 d-flex justify-content-end gap-2 mt-3">
            <button class="btn btn-primary px-4 rounded-3" @click="timKiem">Tìm Kiếm</button>
            <button class="btn btn-danger px-4 rounded-3" @click="lamMoi">Làm Mới</button>
            <button class="btn btn-success px-4 rounded-3" @click="xuatFile">Xuất File</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Danh Sách Hóa Đơn -->
    <div class="card shadow-sm border-0 rounded-4">
      <div class="card-body">
        <div class="d-flex align-items-center gap-3 mb-3">
          <div class="icon-box">
            <i class="fa-regular fa-file-lines"></i>
          </div>
          <h5 class="mb-0 fw-semibold">Danh Sách Hóa Đơn</h5>
        </div>

        <div class="table-responsive">
          <table class="table align-middle">
            <thead class="table-light">
              <tr>
                <th>STT</th>
                <th>Mã Hóa Đơn</th>
                <th>Tên Khách Hàng</th>
                <th>Tên Nhân Viên</th>
                <th>Tổng Tiền</th>
                <th>Ngày Tạo</th>
                <th>Loại Đơn</th>
                <th class="text-center">Hành Động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(hd, index) in filteredHoaDon" :key="hd.id">
                <td>{{ index + 1 }}</td>
                <td>{{ hd.maHD }}</td>
                <td>{{ hd.khachHang }}</td>
                <td>{{ hd.nhanVien }}</td>
                <td class="fw-semibold">{{ hd.tongTien.toLocaleString('vi-VN') }}đ</td>
                <td>{{ hd.ngayTao }}</td>
                <td>{{ hd.loaiDon }}</td>
                <td class="text-center">
                  <button class="btn-view" @click="xemChiTiet(hd)">👁️</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>

    <!-- MODAL CHI TIẾT HÓA ĐƠN -->
<teleport to="body">
<div v-if="showModal" class="modal-overlay" @click.self="closeModal">
  <div class="modal-content modal-xl">

    <!-- TRẠNG THÁI ĐƠN -->
    <div class="order-status">
      <div v-for="(st, i) in trangThaiList" :key="i"
           :class="['status-step', selectedHD.trangThai >= i ? 'active' : '']">
        <div class="icon">{{ st.icon }}</div>
        <span>{{ st.label }}</span>
      </div>
    </div>

    <!-- NỘI DUNG -->
    <div class="row mt-4">
      <!-- LEFT -->
      <div class="col-md-8">
        <!-- SẢN PHẨM -->
        <div class="card mb-3">
          <div class="card-header fw-bold">Sản phẩm</div>
          <table class="table mb-0">
            <thead>
              <tr>
                <th>Tên SP</th>
                <th>Số lượng</th>
                <th>Giá</th>
                <th>Tổng</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="sp in selectedHD.sanPham" :key="sp.id">
                <td>{{ sp.ten }}</td>
                <td>{{ sp.soLuong }}</td>
                <td>{{ sp.gia.toLocaleString() }}đ</td>
                <td>{{ (sp.soLuong * sp.gia).toLocaleString() }}đ</td>
              </tr>
            </tbody>
          </table>
          <div class="p-3">
            <button class="btn btn-outline-primary btn-sm">+ Thêm sản phẩm</button>
          </div>
        </div>

        <!-- KHÁCH HÀNG -->
        <div class="card">
          <div class="card-header fw-bold">Thông tin khách hàng</div>
          <div class="card-body row g-3">
            <div class="col-md-6">
              <label>Tên người nhận</label>
              <input v-model="selectedHD.tenKhachHang" class="form-control" />
            </div>
            <div class="col-md-6">
              <label>SĐT</label>
              <input v-model="selectedHD.sdt" class="form-control" />
            </div>
            <div class="col-md-12">
              <label>Địa chỉ</label>
              <input v-model="selectedHD.diaChi" class="form-control" />
            </div>
            <div class="col-md-12">
              <label>Ghi chú</label>
              <textarea v-model="selectedHD.ghiChu" class="form-control"></textarea>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT -->
      <div class="col-md-4">
        <div class="card">
          <div class="card-header fw-bold">Thanh toán</div>
          <div class="card-body">
            <p>Tổng tiền: <b>{{ selectedHD.tongTien.toLocaleString() }}đ</b></p>
            <p>Đã trả: <b>{{ selectedHD.daThanhToan.toLocaleString() }}đ</b></p>
            <p class="text-danger">
              Còn lại: <b>{{ (selectedHD.tongTien - selectedHD.daThanhToan).toLocaleString() }}đ</b>
            </p>

            <select v-model="selectedHD.trangThai" class="form-select mt-3">
              <option v-for="(st,i) in trangThaiList" :value="i">
                {{ st.label }}
              </option>
            </select>

            <button class="btn btn-danger w-100 mt-3" @click="capNhatHoaDon">

              CẬP NHẬT ĐƠN HÀNG
            </button>

            <button class="btn btn-outline-secondary w-100 mt-2" @click="closeModal">
              Đóng
            </button>
          </div>
        </div>

        <div class="card mt-3">
          <div class="card-header fw-bold">Lịch sử</div>
          <div class="card-body small">
            <p>- Tạo đơn: {{ selectedHD.ngayTao }}</p>
            <p>- Thanh toán lần 1: {{ selectedHD.daThanhToan.toLocaleString() }}đ</p>
            
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
</teleport>



  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"

const API_HD = "http://localhost:8080/api/admin/hoa-don"

const hoaDonList = ref([])
const filteredHoaDon = ref([])

const filterMaHD = ref("")
const filterLoaiDon = ref("")
const filterNgayBD = ref("")
const filterNgayKT = ref("")

const showModal = ref(false)

const trangThaiList = [
  { label: "Chờ xác nhận", icon: "🛒" },
  { label: "Đã thanh toán", icon: "💰" },
  { label: "Chờ giao", icon: "🚚" },
  { label: "Đang giao", icon: "📦" },
  { label: "Hoàn thành", icon: "⭐" }
]

const trangThaiMap = {
  CHO_XAC_NHAN: 0,
  DA_THANH_TOAN: 1,
  CHO_GIAO: 2,
  DANG_GIAO: 3,
  HOAN_THANH: 4
}

const selectedHD = ref({
  id: null,
  maHD: "",
  tenKhachHang: "",
  sdt: "",
  diaChi: "",
  ghiChu: "",
  tongTien: 0,
  daThanhToan: 0,
  ngayTao: "",
  trangThai: 0,
  sanPham: []
})

/* ================= LOAD ================= */
const loadHoaDon = async () => {
  const res = await axios.get(API_HD)

  hoaDonList.value = res.data.map(hd => ({
    id: hd.id,
    maHD: hd.maHoaDon,
    khachHang: hd.tenKhachHang ?? "",
    nhanVien: hd.idNhanVien ?? "",
    tongTien: hd.tongTien ?? 0,
    ngayTao: hd.ngayTao ? hd.ngayTao.substring(0, 10) : "",
    loaiDon: hd.loaiDon ? "Online" : "Tại cửa hàng",
    trangThaiHienTai: hd.trangThaiHienTai,
    trangThai: trangThaiMap[hd.trangThaiHienTai] ?? 0
  }))

  filteredHoaDon.value = [...hoaDonList.value]
}

onMounted(loadHoaDon)

/* ================= SEARCH ================= */
const timKiem = () => {
  filteredHoaDon.value = hoaDonList.value.filter(hd => {
    const ma = filterMaHD.value ? hd.maHD.includes(filterMaHD.value) : true
    const loai = filterLoaiDon.value ? hd.loaiDon === filterLoaiDon.value : true
    const bd = filterNgayBD.value ? hd.ngayTao >= filterNgayBD.value : true
    const kt = filterNgayKT.value ? hd.ngayTao <= filterNgayKT.value : true
    return ma && loai && bd && kt
  })
}

const lamMoi = async () => {
  filterMaHD.value = ""
  filterLoaiDon.value = ""
  filterNgayBD.value = ""
  filterNgayKT.value = ""
  await loadHoaDon()
}

/* ================= VIEW ================= */
const xemChiTiet = async (hd) => {
  const res = await axios.get(`${API_HD}/${hd.id}`)
  const d = res.data

  selectedHD.value = {
    id: d.id,
    maHD: d.maHoaDon,
    tenKhachHang: d.tenKhachHang ?? "",
    sdt: d.soDienThoaiKhachHang ?? "",
    diaChi: d.diaChiKhachHang ?? "",
    ghiChu: d.ghiChu ?? "",
    tongTien: d.tongTien ?? 0,
    daThanhToan: d.tongTienSauGiam ?? 0,
    ngayTao: d.ngayTao?.substring(0, 10) ?? "",
    trangThai: trangThaiMap[d.trangThaiHienTai] ?? 0,
    sanPham: d.chiTietHoaDon ?? []
  }

  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

/* ================= UPDATE ================= */
const capNhatHoaDon = async () => {
  try {
    const trangThaiString = Object.keys(trangThaiMap)
      .find(k => trangThaiMap[k] === selectedHD.value.trangThai)

    await axios.put(`${API_HD}/${selectedHD.value.id}`, {
      tenKhachHang: selectedHD.value.tenKhachHang,
      soDienThoaiKhachHang: selectedHD.value.sdt,
      diaChiKhachHang: selectedHD.value.diaChi,
      ghiChu: selectedHD.value.ghiChu,
      trangThaiHienTai: trangThaiString
    })

    alert("✅ Cập nhật thành công")
    showModal.value = false
    await loadHoaDon()
  } catch (e) {
    console.error("❌ UPDATE ERROR:", e.response?.data || e)
    alert("❌ Cập nhật thất bại")
  }
}
</script>









<style scoped>
/* Filter & Table */
.table th, .table td { font-size: 14px; }
.btn-view { border: none; background: none; font-size: 16px; cursor: pointer; transition: 0.2s; }
.btn-view:hover { color: #0dcaf0; }

/* Modal */
.modal-overlay {
  position: fixed; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.35);
  display:flex; align-items:center; justify-content:center; z-index:999;
}
.modal-content {
  background:#fff; border-radius:15px; display:flex; gap:25px; max-width:750px; width:90%; padding:25px;
  box-shadow:0 8px 25px rgba(0,0,0,0.25);
}

/* Left detail */
.modal-left { flex:2; display:flex; flex-direction:column; gap:12px; }
.card-detail input, .card-detail select { padding:8px 10px; border-radius:8px; border:1px solid #ddd; }
.detail-item span { font-weight:600; margin-right:6px; }

/* Right CRUD */
.modal-right { flex:1; display:flex; flex-direction:column; gap:15px; align-items:center; }
.modal-right h5 { text-align:center; }
.modal-right .btn {
  width:100%; padding:12px; font-weight:600; border-radius:12px; color:#fff; border:none;
  cursor:pointer; transition:0.3s;
  box-shadow:0 4px 12px rgba(0,0,0,0.15);
}
.btn-them { background: linear-gradient(90deg,#0dcaf0,#0aa5c3); }
.btn-them:hover { background: linear-gradient(90deg,#0aa5c3,#0dcaf0); }
.btn-sua { background: linear-gradient(90deg,#ffc107,#e6b800); color:#000; }
.btn-sua:hover { background: linear-gradient(90deg,#e6b800,#ffc107); }
.btn-xoa { background: linear-gradient(90deg,#dc3545,#a71d2a); }
.btn-xoa:hover { background: linear-gradient(90deg,#a71d2a,#dc3545); }
.btn-dong { background: #6c757d; }
.btn-dong:hover { background:#5a6268; }

.modal-xl { max-width: 1200px; }

.order-status {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.status-step {
  text-align: center;
  flex: 1;
  opacity: 0.4;
}
.status-step.active {
  opacity: 1;
  color: green;
}
.status-step .icon {
  font-size: 28px;
  margin-bottom: 5px;
}


/* Icon box */
.icon-box { width:42px;height:42px;background:#ffecec;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#dc3545;font-size:20px; }
</style>
