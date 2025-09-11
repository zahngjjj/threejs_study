<template>
  <div id="three-dom" ref="screenDom"></div>
</template>
<script setup>
import * as THREE from 'three'
import { onMounted, ref } from 'vue'

const screenDom = ref(null)
const init = () => {
  // 创建场景
  const scene = new THREE.Scene()
  // 创建相机
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  )
  camera.position.z = 5
  // 创建渲染器
  const renderer = new THREE.WebGLRenderer()
  renderer.setSize(window.innerWidth, window.innerHeight)
  screenDom.value.appendChild(renderer.domElement)
  // 创建几何体
  const geometry = new THREE.BufferGeometry()
  const vertices = new Float32Array([0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0])
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
  // 创建材质
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 })
  // 创建网格
  const mesh = new THREE.Mesh(geometry, material)

  scene.add(mesh)

  // 全屏状态变化监听
  document.addEventListener('fullscreenchange', () => {
    setTimeout(() => {
      camera.aspect = screenDom.value.clientWidth / screenDom.value.clientHeight
      renderer.setSize(
        screenDom.value.clientWidth,
        screenDom.value.clientHeight
      )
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
