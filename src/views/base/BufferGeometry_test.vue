<template>
  <div id="three-dom" ref="screenDom"></div>
</template>
<script setup>
import * as THREE from 'three'
import { onMounted, ref } from 'vue'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GUI } from 'dat.gui'

const screenDom = ref(null)
const init = () => {
  // 创建场景
  const scene = new THREE.Scene()
  // 创建相机
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 5
  // 创建渲染器
  const renderer = new THREE.WebGLRenderer()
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

  const geometry = new THREE.BufferGeometry()
  // 创建一个简单的矩形. 在这里我们左上和右下顶点被复制了两次。
  // 因为在两个三角面片里，这两个顶点都需要被用到。
  //   const vertices = new Float32Array([
  //     -1.0, -1.0, 1.0, 1.0, -1.0, 1.0, 1.0, 1.0, 1.0,

  //     1.0, 1.0, 1.0, -1.0, 1.0, 1.0, -1.0, -1.0, 1.0
  //   ])

  //   // itemSize = 3 因为每个顶点都是一个三元组。
  //   geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))

  // prettier-ignore
  const vertices = new Float32Array([
  -1, -1, 0, // 顶点0：左下角
   1, -1, 0, // 顶点1：右下角
   1,  1, 0, // 顶点2：右上角
  -1,  1, 0  // 顶点3：左上角
])

  const indices = [0, 1, 2, 2, 3, 0]
  // 3 不是坐标 ,而是顶点的编号 (索引)
  /*  第一个三角形 [0,1,2]：
    3 ---- 2 ←
    |    ↗ |
    |  ↗   |
    ↑ ---- 1
    0
    逆时针：0→1→2

    第二个三角形 [2,3,0]：
    3 ← -- 2
    | ↖   |
    |   ↖ |
    0 ---- 1
    逆时针：2→3→0
 */

  geometry.setIndex(indices)
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))

  // 添加groups来分组不同的面
  // 第一个三角形 (索引 0, 1, 2) - 使用第一个材质
  geometry.addGroup(0, 3, 0) // 从索引0开始，3个索引，使用材质0
  // 第二个三角形 (索引 2, 3, 0) - 使用第二个材质
  geometry.addGroup(3, 3, 1) // 从索引3开始，3个索引，使用材质1

  console.log(geometry, 'geomety')
  // side: THREE.DoubleSide  材质设置为双面的,  在threejs 里 ,逆时针是正面, 顺时针是反面
  //   const material = new THREE.MeshBasicMaterial({
  //     color: 0xff0000,
  //     side: THREE.DoubleSide
  //   })

  // 创建两个不同的材质
  const material1 = new THREE.MeshBasicMaterial({
    color: 0xff0000, // 红色
    side: THREE.DoubleSide
    // wireframe: true // 材质变成线框
  })

  const material2 = new THREE.MeshBasicMaterial({
    color: 0x00ff00, // 绿色
    side: THREE.DoubleSide
  })

  // 创建材质数组
  const materials = [material1, material2]

  const mesh = new THREE.Mesh(geometry, materials)
  scene.add(mesh)

  // 创建世界坐标辅助器
  const axesHelper = new THREE.AxesHelper(5)
  scene.add(axesHelper)
  // 创建GUI控制器
  //   const gui = new GUI()
  //   const guiParams = {
  //     wireframe: false
  //   }

  //   // 添加线框模式控制
  //   // prettier-ignore
  //   gui.add(guiParams, 'wireframe').name('线框模式').onChange((value) => {
  //     material.wireframe = value
  //   })

  // 创建GUI控制器 , 修复2个面材质不一样,线框模式失效的bug
  const gui = new GUI()
  const guiParams = {
    wireframe1: false,
    wireframe2: false,
    showBothMaterials: true
  }

  // 添加线框模式控制 - 修复版本
  gui
    .add(guiParams, 'wireframe1')
    .name('第一个面线框模式')
    .onChange(value => {
      materials[0].wireframe = value
      // 强制更新材质
      materials[0].needsUpdate = true
    })

  gui
    .add(guiParams, 'wireframe2')
    .name('第二个面线框模式')
    .onChange(value => {
      materials[1].wireframe = value
      // 强制更新材质
      materials[1].needsUpdate = true
    })

  // 添加材质颜色控制
  const colorFolder = gui.addFolder('材质颜色')
  const colorParams = {
    color1: '#ff0000',
    color2: '#00ff00'
  }

  colorFolder
    .addColor(colorParams, 'color1')
    .name('第一个面颜色')
    .onChange(value => {
      materials[0].color.setHex(value.replace('#', '0x'))
    })

  colorFolder
    .addColor(colorParams, 'color2')
    .name('第二个面颜色')
    .onChange(value => {
      materials[1].color.setHex(value.replace('#', '0x'))
    })

  colorFolder.open()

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
