<template>
  <div id="three-dom" ref="screenDom"></div>
</template>
<script setup>
import * as THREE from 'three'
import { onMounted, ref } from 'vue'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

const screenDom = ref(null)
onMounted(() => {
  init()
})
const init = () => {
  // 创建场景
  const scene = new THREE.Scene()
  // 创建透视摄像机
  const camera = new THREE.PerspectiveCamera(
    45,
    screenDom.value.clientWidth / screenDom.value.clientHeight,
    0.1,
    1000
  )

  // 设置相机的位置
  camera.position.set(2, 1, 5)
  camera.lookAt(0, 0, 0)

  // 创建render
  const renderer = new THREE.WebGLRenderer()
  renderer.setSize(screenDom.value.clientWidth, screenDom.value.clientHeight)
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

  // 创建几何体
  const cube = new THREE.BoxGeometry(1, 1, 1)

  // 创建材质
  const material = new THREE.MeshBasicMaterial({ color: 0xfabf14 })

  // 创建网格
  const mesh = new THREE.Mesh(cube, material)
  scene.add(mesh)

  // 创建世界坐标辅助器
  const axesHelper = new THREE.AxesHelper(5)
  scene.add(axesHelper)

  // 创建动画
  function animate() {
    // 旋转
    const time = Date.now() * 0.0001

    mesh.rotation.x += 0.01
    mesh.rotation.z += 0.01

    mesh.position.x = Math.sin(time) * 2
    mesh.position.y = Math.cos(time) * 2

    // 缩放
    mesh.scale.set(0.5, 0.5, 0.5)
    // 渲染场景和相机
    renderer.render(scene, camera)
    requestAnimationFrame(animate)
  }

  animate()

  // 增加窗口缩放自适应
  window.addEventListener('resize', () => {
    camera.aspect = screenDom.value.clientWidth / screenDom.value.clientHeight
    renderer.setSize(screenDom.value.clientWidth, screenDom.value.clientHeight)
    camera.updateProjectionMatrix()
  })
}
</script>
<style lang="less" scoped>
#three-dom {
  width: 100%;
  height: 100%;
}
</style>
