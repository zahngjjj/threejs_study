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
  scene.background = new THREE.Color(0x87CEEB) // 天蓝色
  
  // 创建雾效果 - 线性雾
  const fog = new THREE.Fog(0x87CEEB, 10, 50) // 颜色，近距离，远距离
  scene.fog = fog
  
  // 创建地面
  const groundGeometry = new THREE.PlaneGeometry(100, 100)
  const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 })
  const ground = new THREE.Mesh(groundGeometry, groundMaterial)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -2
  scene.add(ground)
  
  // 创建多个立方体来展示雾效果
  const cubes = []
  const cubeGeometry = new THREE.BoxGeometry(2, 2, 2)
  const cubeMaterial = new THREE.MeshLambertMaterial({ color: 0xff6b6b })
  
  for (let i = 0; i < 20; i++) {
    const cube = new THREE.Mesh(cubeGeometry, cubeMaterial)
    cube.position.set(
      (Math.random() - 0.5) * 80,
      Math.random() * 10,
      (Math.random() - 0.5) * 80
    )
    cube.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    )
    cubes.push(cube)
    scene.add(cube)
  }
  
  // 创建球体
  const spheres = []
  const sphereGeometry = new THREE.SphereGeometry(1.5, 32, 32)
  const sphereMaterial = new THREE.MeshLambertMaterial({ color: 0x4ecdc4 })
  
  for (let i = 0; i < 15; i++) {
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
    sphere.position.set(
      (Math.random() - 0.5) * 60,
      Math.random() * 8 + 2,
      (Math.random() - 0.5) * 60
    )
    spheres.push(sphere)
    scene.add(sphere)
  }
  
  // 添加环境光
  const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  scene.add(ambientLight)
  
  // 添加方向光
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(10, 10, 5)
  scene.add(directionalLight)
  
  // 创建GUI控制器
  const gui = new dat.GUI()
  
  // 雾效果控制
  const fogFolder = gui.addFolder('雾效果控制')
  const fogParams = {
    enabled: true,
    type: 'Linear', // Linear 或 Exponential
    color: '#87CEEB',
    near: 10,
    far: 50,
    density: 0.02
  }
  
  fogFolder.add(fogParams, 'enabled').onChange((value) => {
    scene.fog = value ? fog : null
  })
  
  fogFolder.add(fogParams, 'type', ['Linear', 'Exponential']).onChange((value) => {
    if (value === 'Linear') {
      scene.fog = new THREE.Fog(new THREE.Color(fogParams.color), fogParams.near, fogParams.far)
    } else {
      scene.fog = new THREE.FogExp2(new THREE.Color(fogParams.color), fogParams.density)
    }
  })
  
  fogFolder.addColor(fogParams, 'color').onChange((value) => {
    const color = new THREE.Color(value)
    scene.background = color
    if (scene.fog) {
      scene.fog.color = color
    }
  })
  
  fogFolder.add(fogParams, 'near', 1, 30).onChange((value) => {
    if (scene.fog && scene.fog.isFog) {
      scene.fog.near = value
    }
  })
  
  fogFolder.add(fogParams, 'far', 20, 100).onChange((value) => {
    if (scene.fog && scene.fog.isFog) {
      scene.fog.far = value
    }
  })
  
  fogFolder.add(fogParams, 'density', 0.001, 0.1).onChange((value) => {
    if (scene.fog && scene.fog.isFogExp2) {
      scene.fog.density = value
    }
  })
  
  fogFolder.open()
  
  // 相机控制
  const cameraFolder = gui.addFolder('相机控制')
  const cameraParams = {
    x: camera.position.x,
    y: camera.position.y,
    z: camera.position.z
  }
  
  cameraFolder.add(cameraParams, 'x', -50, 50).onChange((value) => {
    camera.position.x = value
  })
  
  cameraFolder.add(cameraParams, 'y', 0, 30).onChange((value) => {
    camera.position.y = value
  })
  
  cameraFolder.add(cameraParams, 'z', -50, 50).onChange((value) => {
    camera.position.z = value
  })
  
  // 动画循环
  const animate = () => {
    requestAnimationFrame(animate)
    
    // 旋转立方体
    cubes.forEach((cube, index) => {
      cube.rotation.x += 0.01 * (index % 3 + 1)
      cube.rotation.y += 0.01 * (index % 2 + 1)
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
    gui.destroy()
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