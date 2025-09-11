<template>
  <div id="three-dom" ref="screenDom"></div>
</template>
<script setup>
import * as THREE from 'three'
import { onMounted, ref } from 'vue'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import * as dat from 'dat.gui'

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

  // GUI控制参数
  const guiParams = {
    color: '#fabf14',
    rotationSpeedX: 0.01,
    rotationSpeedZ: 0.01,
    scale: 0.5,
    animationSpeed: 0.0001,
    showAxes: true,
    wireframe: false,
    width: 1,
    height: 1,
    depth: 1,
    enterFullscreen: () => {
      if (screenDom.value.requestFullscreen) {
        screenDom.value.requestFullscreen()
      } else if (screenDom.value.webkitRequestFullscreen) {
        screenDom.value.webkitRequestFullscreen()
      } else if (screenDom.value.msRequestFullscreen) {
        screenDom.value.msRequestFullscreen()
      }
    },
    exitFullscreen: () => {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen()
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen()
      }
    }
  }

  // 创建GUI
  const gui = new dat.GUI()

  // 添加颜色控制
  gui
    .addColor(guiParams, 'color')
    .name('立方体颜色')
    .onChange((value) => {
      material.color.setHex(value.replace('#', '0x'))
    })

  // 添加旋转速度控制
  const rotationFolder = gui.addFolder('旋转控制')
  rotationFolder
    .add(guiParams, 'rotationSpeedX', 0, 0.1, 0.001)
    .name('X轴旋转速度')
  rotationFolder
    .add(guiParams, 'rotationSpeedZ', 0, 0.1, 0.001)
    .name('Z轴旋转速度')
  rotationFolder.open()

  // 添加缩放控制
  gui
    .add(guiParams, 'scale', 0.1, 2, 0.1)
    .name('缩放大小')
    .onChange((value) => {
      mesh.scale.set(value, value, value)
    })
  // 添加线框模式控制
  gui
    .add(guiParams, 'wireframe')
    .name('线框模式')
    .onChange((value) => {
      material.wireframe = value
    })
  // 添加几何体尺寸控制
  const geometryFolder = gui.addFolder('几何体尺寸')
  geometryFolder
    .add(guiParams, 'width', 0.1, 5, 0.1)
    .name('宽度')
    .onChange((value) => {
      // 重新创建几何体
      mesh.geometry.dispose() // 释放旧几何体内存
      mesh.geometry = new THREE.BoxGeometry(
        value,
        guiParams.height,
        guiParams.depth
      )
    })
  geometryFolder
    .add(guiParams, 'height', 0.1, 5, 0.1)
    .name('高度')
    .onChange((value) => {
      // 重新创建几何体
      mesh.geometry.dispose() // 释放旧几何体内存
      mesh.geometry = new THREE.BoxGeometry(
        guiParams.width,
        value,
        guiParams.depth
      )
    })
  geometryFolder
    .add(guiParams, 'depth', 0.1, 5, 0.1)
    .name('深度')
    .onChange((value) => {
      // 重新创建几何体
      mesh.geometry.dispose() // 释放旧几何体内存
      mesh.geometry = new THREE.BoxGeometry(
        guiParams.width,
        guiParams.height,
        value
      )
    })
  geometryFolder.open()
  // 添加动画速度控制
  gui.add(guiParams, 'animationSpeed', 0, 0.001, 0.00001).name('动画速度')

  // 添加坐标轴显示控制
  gui
    .add(guiParams, 'showAxes')
    .name('显示坐标轴')
    .onChange((value) => {
      axesHelper.visible = value
    })

  // 添加全屏控制
  const fullscreenFolder = gui.addFolder('全屏控制')
  fullscreenFolder.add(guiParams, 'enterFullscreen').name('进入全屏')
  fullscreenFolder.add(guiParams, 'exitFullscreen').name('退出全屏')
  fullscreenFolder.open()

  // 创建动画
  function animate() {
    // 旋转
    const time = Date.now() * guiParams.animationSpeed

    mesh.rotation.x += guiParams.rotationSpeedX
    mesh.rotation.z += guiParams.rotationSpeedZ

    mesh.position.x = Math.sin(time) * 2
    mesh.position.y = Math.cos(time) * 2

    // 更新控制器
    controls.update()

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
</script>
<style lang="less" scoped>
#three-dom {
  width: 100%;
  height: 100%;
}
</style>
