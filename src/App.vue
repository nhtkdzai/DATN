<template>
  <div class="d-flex min-vh-100 bg-light">
    <!-- SIDEBAR -->
    <aside class="sidebar bg-white border-end position-fixed h-100" style="width:280px">
      <div class="p-4 text-center">
        <img src="@/assets/logo.png" style="height:100px">
      </div>

      <nav class="px-3">
        <button class="menu">
          <i class="fa-solid fa-chart-line"></i>
          <span>Tổng quan</span>
        </button>

        <button class="menu">
          <i class="fa-solid fa-cart-shopping"></i>
          <span>Bán hàng tại quầy</span>
        </button>

        <button class="menu active">
          <i class="fa-solid fa-file-invoice"></i>
          <span>Quản lý hóa đơn</span>
        </button>

        <button class="menu">
          <i class="fa-solid fa-box"></i>
          <span>Quản lý sản phẩm</span>
        </button>

        <button class="menu">
          <i class="fa-solid fa-tags"></i>
          <span>Khuyến mãi</span>
        </button>

        <button class="menu">
          <i class="fa-solid fa-user-gear"></i>
          <span>Quản lý tài khoản</span>
        </button>
      </nav>
    </aside>

    <!-- MAIN -->
    <main class="flex-grow-1" style="margin-left:280px">
      <header class="bg-white border-bottom p-3 d-flex justify-content-end">
        <button class="btn btn-light me-2">🌙</button>
        <button class="btn btn-light">👤</button>
      </header>

      <router-view />
    </main>
  </div>
</template>

<style scoped>
.menu{
  width:100%;
  border:none;
  background:none;
  padding:14px 16px;
  text-align:left;
  border-radius:10px;
  display:flex;
  align-items:center;
  gap:12px;
  font-size:15px;
  transition:0.2s;
}

.menu i{
  width:20px;
  font-size:16px;
}

.menu:hover{
  background:#f5f5f5;
}

.active{
  background:#ffecec;
  color:#dc3545;
  font-weight:600;
}
</style>
