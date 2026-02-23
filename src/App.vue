<template>
  <div id="app">
    <h1 class="title">🎀 So Dolly - เลือกลุคให้น้อง 🎀</h1>
    
    <div class="main-layout">
      
      <div class="menu-section">
        <h2>สกินน้องตุ๊กตา</h2>
        <div class="skin-controls">
          <button 
            v-for="n in 6" :key="n" 
            @click="changeSkin(n)"
            :class="{ active: currentSkin === n }"
          >
            Skin {{ n }}
          </button>
        </div>
      </div>

      <div class="canvas-section">
        <v-stage :config="stageConfig">
          <v-layer>
            <v-image :config="bodyConfig" />
          </v-layer>
        </v-stage>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, markRaw } from 'vue'; // เพิ่ม markRaw ตรงนี้

const stageConfig = ref({
  width: 400,
  height: 500,
});

const currentSkin = ref(1);

const bodyConfig = ref({
  x: 100,
  y: 50,
  width: 200,
  height: 400,
  image: null,
});

const loadSkinImage = () => {
  const imageObj = new Image();
  imageObj.src = `/skin/${currentSkin.value}-skin.png`;
  
  imageObj.onload = () => {
    // 1. ตั้งเป้าหมายว่าอยากให้น้องตุ๊กตาสูงเท่าไหร่ (Canvas เราสูง 500 เลยตั้งไว้ 450 จะได้มีขอบบนล่าง)
    const targetHeight = 450; 
    
    // 2. คำนวณอัตราย่อส่วนจากรูปจริง (1668 x 2420)
    const scale = targetHeight / imageObj.height; 
    
    // 3. เอาความกว้างจริง มาคูณอัตราย่อ จะได้ความกว้างใหม่ที่สัดส่วนเป๊ะ!
    const targetWidth = imageObj.width * scale; 

    // 4. คำนวณหาจุด x ให้อยู่กึ่งกลาง Canvas พอดี (Canvas กว้าง 400)
    const centerX = (400 - targetWidth) / 2;

    bodyConfig.value = {
      ...bodyConfig.value,
      width: targetWidth,   // ใส่ความกว้างที่คำนวณได้
      height: targetHeight, // ใส่ความสูงที่ตั้งไว้
      x: centerX,           // จัดให้อยู่ตรงกลางซ้าย-ขวา
      y: 25,                // ขยับลงมาจากขอบบน 25px
      image: markRaw(imageObj) 
    };
  };

  imageObj.onerror = () => {
    console.error(`🚨 หาไฟล์รูปไม่เจอ: public/skin/${currentSkin.value}-skin.png`);
  };
};

const changeSkin = (skinNumber) => {
  currentSkin.value = skinNumber;
  loadSkinImage();
};

onMounted(() => {
  loadSkinImage();
});
</script>

<style>
/* ตั้งค่าพื้นหลังเว็บ */
body {
  margin: 0;
  background-color: #fff0f5;
  font-family: 'Comic Sans MS', cursive, sans-serif;
}

#app {
  text-align: center;
  padding: 20px;
}

.title {
  color: #ff69b4;
  margin-bottom: 30px;
}

/* --- ส่วนจัดเลย์เอาต์ ซ้าย-ขวา --- */
.main-layout {
  display: flex;
  justify-content: center; /* ให้อยู่ตรงกลางจอ */
  align-items: flex-start; /* ให้อยู่ชิดขอบบน */
  gap: 50px; /* ระยะห่างระหว่างเมนูกับตุ๊กตา */
  max-width: 900px;
  margin: 0 auto;
}

/* ดีไซน์ฝั่งเมนู (ซ้าย) */
.menu-section {
  background: white;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(255, 182, 193, 0.5);
  width: 200px;
}

.skin-controls {
  display: flex;
  flex-direction: column; /* เรียงปุ่มจากบนลงล่าง */
  gap: 10px;
}

.skin-controls button {
  padding: 12px;
  background: #ffb6c1;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.skin-controls button:hover {
  background: #ff99cc;
}

.skin-controls button.active {
  background: #ff1493;
  color: white;
  font-weight: bold;
  transform: scale(1.05); /* เด้งขึ้นมานิดนึง */
}

/* ดีไซน์ฝั่ง Canvas (ขวา) */
.canvas-section {
  background: white;
  border: 5px dashed #ffb6c1;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(255, 182, 193, 0.5);
  overflow: hidden; /* ไม่ให้รูปทะลุขอบ */
}
</style>