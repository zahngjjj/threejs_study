<template>
  <div id="three-dom" ref="screenDom"></div>
</template>
<script setup>
import * as THREE from 'three'
import { onMounted, ref } from 'vue'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import dingzhiImage from '@/assets/images/common/dingzhi.webp'
// 引入hdr 全景图片加载器
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js'

const screenDom = ref(null)
const init = () => {
  // 创建场景
  const scene = new THREE.Scene()
  // 创建相机
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 5
  // 创建渲染器
  // 添加 antialias: true 参数 , 抗锯齿
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  screenDom.value.appendChild(renderer.domElement)

  // 创建轨道控制器
  const controls = new OrbitControls(camera, renderer.domElement)
  // 设置控制器的一些属性（可选）
  controls.enableDamping = true // 启用阻尼（惯性）
  controls.dampingFactor = 0.05 // 阻尼系数
  controls.screenSpacePanning = false // 禁用平移
  controls.minDistance = 1 // 最小缩放距离
  controls.maxDistance = 100 // 最大缩放距离
  controls.maxPolarAngle = Math.PI / 2 // 限制垂直旋转角度

  // 创建纹理加载器
  const textureLoader = new THREE.TextureLoader()
  // 加载纹理
  const texture = textureLoader.load(dingzhiImage)

  const rgbaLoader = new RGBELoader()

  rgbaLoader.load('./hdr/german_town_street_4k.hdr', envMap => {
    // 设置球形
    envMap.mapping = THREE.EquirectangularReflectionMapping
    scene.background = envMap
    scene.environment = envMap
  })

  const geometry = new THREE.PlaneGeometry(2, 2)
  const material = new THREE.MeshBasicMaterial({
    color: 0xffffff, // 绿色
    side: THREE.DoubleSide,
    map: texture,
    transparent: true // 允许透明
  })

  const mesh = new THREE.Mesh(geometry, material)
  scene.add(mesh)

  // 创建世界坐标辅助器
  const axesHelper = new THREE.AxesHelper(5)
  scene.add(axesHelper)

  // 添加渲染循环
  function animate() {
    requestAnimationFrame(animate)
    renderer.render(scene, camera)
  }
  animate()

  // 增加窗口缩放自适应
  window.addEventListener('resize', () => {
    camera.aspect = screenDom.value.clientWidth / screenDom.value.clientHeight
    renderer.setSize(screenDom.value.clientWidth, screenDom.value.clientHeight)
    camera.updateProjectionMatrix()
  })

  // 全屏状态变化监听
  document.addEventListener('fullscreenchange', () => {
    setTimeout(() => {
      camera.aspect = screenDom.value.clientWidth / screenDom.value.clientHeight
      renderer.setSize(screenDom.value.clientWidth, screenDom.value.clientHeight)
      camera.updateProjectionMatrix()
    }, 100)
  })
}
onMounted(() => {
  init()
})
</script>
<style lang="less" scoped>
#three-dom {
  width: 100%;
  height: 100%;
}
</style>
