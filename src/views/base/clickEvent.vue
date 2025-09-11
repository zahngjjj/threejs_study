<template>
  <div id="three-dom" ref="screenDom"></div>
</template>

<script setup>
import * as THREE from 'three'
import { onMounted, ref } from 'vue'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import * as dat from 'dat.gui'

const screenDom = ref(null)

const init = () => {
  // 创建场景
  const scene = new THREE.Scene()

  // 创建相机
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.set(0, 5, 20)

  // 创建渲染器
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(window.devicePixelRatio)
  screenDom.value.appendChild(renderer.domElement)

  // 创建轨道控制器
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05

  // 设置场景背景色
  scene.background = new THREE.Color(0x87ceeb) // 天蓝色

  // 创建地面
  const groundGeometry = new THREE.PlaneGeometry(100, 100)
  const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x228b22 })
  const ground = new THREE.Mesh(groundGeometry, groundMaterial)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -2
  scene.add(ground)

  // 创建多个立方体来展示雾效果
  const cubes = []
  const cubeGeometry = new THREE.BoxGeometry(2, 2, 2)
  const cubeMaterial = new THREE.MeshLambertMaterial({ color: 0xff6b6b })

  for (let i = 0; i < 20; i++) {
    const cube = new THREE.Mesh(cubeGeometry, cubeMaterial.clone()) // 克隆材质以便独立控制颜色
    cube.position.set((Math.random() - 0.5) * 80, Math.random() * 10, (Math.random() - 0.5) * 80)
    cube.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)
    // 保存原始颜色
    cube.userData.originalColor = cube.material.color.clone()
    cubes.push(cube)
    scene.add(cube)
  }

  // 创建球体
  const spheres = []
  const sphereGeometry = new THREE.SphereGeometry(1.5, 32, 32)
  const sphereMaterial = new THREE.MeshLambertMaterial({ color: 0x4ecdc4 })

  for (let i = 0; i < 15; i++) {
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial.clone()) // 克隆材质以便独立控制颜色
    sphere.position.set((Math.random() - 0.5) * 60, Math.random() * 8 + 2, (Math.random() - 0.5) * 60)
    // 保存原始颜色
    sphere.userData.originalColor = sphere.material.color.clone()
    spheres.push(sphere)
    scene.add(sphere)
  }

  // 创建射线投射器用于鼠标悬停检测
  const raycaster = new THREE.Raycaster()
  const mouse = new THREE.Vector2()
  let hoveredObject = null // 当前悬停的对象

  // 鼠标移动事件处理
  const onMouseMove = event => {
    // 将鼠标位置归一化到[-1, 1]
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

    // 更新射线
    raycaster.setFromCamera(mouse, camera)

    // 只检测立方体和球体（排除地面）
    const interactiveObjects = [...cubes, ...spheres]
    const intersects = raycaster.intersectObjects(interactiveObjects)

    if (intersects.length > 0) {
      const intersectedObject = intersects[0].object

      // 如果悬停的是新对象
      if (hoveredObject !== intersectedObject) {
        // 恢复之前悬停对象的颜色
        if (hoveredObject) {
          hoveredObject.material.color.copy(hoveredObject.userData.originalColor)
        }

        // 设置新悬停对象为红色
        hoveredObject = intersectedObject
        hoveredObject.material.color.setHex(0xff0000)
      }
    } else {
      // 没有悬停任何对象，恢复之前悬停对象的颜色
      if (hoveredObject) {
        hoveredObject.material.color.copy(hoveredObject.userData.originalColor)
        hoveredObject = null
      }
    }
  }

  // 添加鼠标移动事件监听器
  window.addEventListener('mousemove', onMouseMove)

  // 添加环境光
  const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  scene.add(ambientLight)

  // 添加方向光
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(10, 10, 5)
  scene.add(directionalLight)

  // 动画循环
  const animate = () => {
    requestAnimationFrame(animate)

    // 旋转立方体
    cubes.forEach((cube, index) => {
      cube.rotation.x += 0.01 * ((index % 3) + 1)
      cube.rotation.y += 0.01 * ((index % 2) + 1)
    })

    // 上下浮动球体
    spheres.forEach((sphere, index) => {
      sphere.position.y += Math.sin(Date.now() * 0.001 + index) * 0.02
    })

    controls.update()
    renderer.render(scene, camera)
  }

  animate()

  // 窗口大小调整
  const handleResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  }

  window.addEventListener('resize', handleResize)

  // 清理函数
  return () => {
    window.removeEventListener('resize', handleResize)
    window.removeEventListener('mousemove', onMouseMove)
    // gui.destroy() // 注释掉因为代码中没有使用gui
  }
}

onMounted(() => {
  init()
})
</script>

<style scoped>
#three-dom {
  width: 100%;
  height: 100%;
}
</style>
