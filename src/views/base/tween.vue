<template>
  <div ref="screenDom" class="screen-dom"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as TWEEN from 'three/examples/jsm/libs/tween.module.js'
import { GUI } from 'three/examples/jsm/libs/lil-gui.module.min.js'

const screenDom = ref(null)
let scene, camera, renderer, controls, gui
let letterL, letterO, letterV, letterE
let animationId

// 动画控制参数
const animationParams = {
  // 字母动画
  letterLAnimation: false,
  letterOAnimation: false,
  letterVAnimation: false,
  letterEAnimation: false,

  // 组合动画
  waveAnimation: false,
  rotateAnimation: false,
  colorAnimation: false,
  scaleAnimation: false,

  // 全局控制
  startAllAnimations: () => startAllAnimations(),
  stopAllAnimations: () => stopAllAnimations(),
  resetPositions: () => resetPositions()
}

// 初始化场景
const initScene = () => {
  // 创建场景
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x1a1a2e)

  // 创建相机
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.set(0, 5, 20)

  // 创建渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  screenDom.value.appendChild(renderer.domElement)

  // 创建轨道控制器
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05
}

// 创建LOVE字母立方体
const createLoveLetters = () => {
  // 创建小立方体几何体
  const cubeGeometry = new THREE.BoxGeometry(1, 1, 1)

  // 字母L的立方体位置数组
  // prettier-ignore
  const letterLPositions = [
    [0, 0, 0], [0, 1, 0], [0, 2, 0], [0, 3, 0], [0, 4, 0], // 竖线（5个立方体）
    [1, 0, 0], [2, 0, 0] // 横线
  ]

  // 字母O的立方体位置数组
  // prettier-ignore
  const letterOPositions = [
    [0, 0, 0], [0, 1, 0], [0, 2, 0], [0, 3, 0], [0, 4, 0], // 左竖线（5个立方体）
    [3, 0, 0], [3, 1, 0], [3, 2, 0], [3, 3, 0], [3, 4, 0], // 右竖线（5个立方体）
    [1, 0, 0], [2, 0, 0], // 下横线
    [1, 4, 0], [2, 4, 0]  // 上横线
  ]

  // 字母V的立方体位置数组
  // prettier-ignore
  const letterVPositions = [
    [0, 4, 0], [0, 3, 0], [1, 2, 0], [2, 1, 0], [3, 0, 0], // 左斜线（5个立方体）
    [6, 4, 0], [6, 3, 0], [5, 2, 0], [4, 1, 0] // 右斜线（4个立方体）
  ]

  // 字母E的立方体位置数组保持不变
  // prettier-ignore
  const letterEPositions = [
    [0, 0, 0], [0, 1, 0], [0, 2, 0], [0, 3, 0], [0, 4, 0], // 左竖线（5个立方体）
    [1, 0, 0], [2, 0, 0], [3, 0, 0], // 下横线
    [1, 2, 0], [2, 2, 0], // 中横线
    [1, 4, 0], [2, 4, 0], [3, 4, 0]  // 上横线
  ]
  // 创建字母L
  const letterLGroup = new THREE.Group()
  const materialL = new THREE.MeshPhongMaterial({
    color: 0xff4757,
    transparent: true,
    opacity: 0.9
  })

  letterLPositions.forEach(pos => {
    const cube = new THREE.Mesh(cubeGeometry, materialL.clone())
    cube.position.set(pos[0], pos[1], pos[2])
    cube.castShadow = true
    letterLGroup.add(cube)
  })
  letterLGroup.position.set(-12, -1.5, 0)
  letterLGroup.userData = { originalColor: 0xff4757, letter: 'L' }
  scene.add(letterLGroup)
  letterL = letterLGroup

  // 创建字母O
  const letterOGroup = new THREE.Group()
  const materialO = new THREE.MeshPhongMaterial({
    color: 0xff6348,
    transparent: true,
    opacity: 0.9
  })

  letterOPositions.forEach(pos => {
    const cube = new THREE.Mesh(cubeGeometry, materialO.clone())
    cube.position.set(pos[0], pos[1], pos[2])
    cube.castShadow = true
    letterOGroup.add(cube)
  })
  letterOGroup.position.set(-4, -1.5, 0)
  letterOGroup.userData = { originalColor: 0xff6348, letter: 'O' }
  scene.add(letterOGroup)
  letterO = letterOGroup

  // 创建字母V
  const letterVGroup = new THREE.Group()
  const materialV = new THREE.MeshPhongMaterial({
    color: 0x5f27cd,
    transparent: true,
    opacity: 0.9
  })

  letterVPositions.forEach(pos => {
    const cube = new THREE.Mesh(cubeGeometry, materialV.clone())
    cube.position.set(pos[0], pos[1], pos[2])
    cube.castShadow = true
    letterVGroup.add(cube)
  })
  letterVGroup.position.set(4, -1.5, 0)
  letterVGroup.userData = { originalColor: 0x5f27cd, letter: 'V' }
  scene.add(letterVGroup)
  letterV = letterVGroup

  // 创建字母E
  const letterEGroup = new THREE.Group()
  const materialE = new THREE.MeshPhongMaterial({
    color: 0xff3838,
    transparent: true,
    opacity: 0.9
  })

  letterEPositions.forEach(pos => {
    const cube = new THREE.Mesh(cubeGeometry, materialE.clone())
    cube.position.set(pos[0], pos[1], pos[2])
    cube.castShadow = true
    letterEGroup.add(cube)
  })
  letterEGroup.position.set(12, -1.5, 0)
  letterEGroup.userData = { originalColor: 0xff3838, letter: 'E' }
  scene.add(letterEGroup)
  letterE = letterEGroup

  // 创建地面
  const groundGeometry = new THREE.PlaneGeometry(40, 20)
  const groundMaterial = new THREE.MeshPhongMaterial({
    color: 0x2c2c54,
    transparent: true,
    opacity: 0.8
  })
  const ground = new THREE.Mesh(groundGeometry, groundMaterial)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -4
  ground.receiveShadow = true
  scene.add(ground)
}

// 添加光照
const addLights = () => {
  // 环境光
  const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  scene.add(ambientLight)

  // 主方向光
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0)
  directionalLight.position.set(10, 15, 5)
  directionalLight.castShadow = true
  directionalLight.shadow.mapSize.width = 2048
  directionalLight.shadow.mapSize.height = 2048
  scene.add(directionalLight)

  // 彩色点光源
  const pointLight1 = new THREE.PointLight(0xff6b6b, 0.8, 30)
  pointLight1.position.set(-10, 8, 5)
  scene.add(pointLight1)

  const pointLight2 = new THREE.PointLight(0x4ecdc4, 0.8, 30)
  pointLight2.position.set(10, 8, 5)
  scene.add(pointLight2)
}

// L字母动画 - 旋转跳跃
const animateLetterL = () => {
  if (animationParams.letterLAnimation) {
    const jumpAndRotate = () => {
      // 跳跃动画
      new TWEEN.Tween(letterL.position)
        .to({ y: 6 }, 1000)
        .easing(TWEEN.Easing.Quadratic.Out)
        .onComplete(() => {
          new TWEEN.Tween(letterL.position).to({ y: 0 }, 1000).easing(TWEEN.Easing.Bounce.Out).start()
        })
        .start()

      // 旋转动画
      new TWEEN.Tween(letterL.rotation)
        .to({ y: letterL.rotation.y + Math.PI * 2 }, 2000)
        .easing(TWEEN.Easing.Elastic.Out)
        .onComplete(() => {
          if (animationParams.letterLAnimation) {
            setTimeout(jumpAndRotate, 1000)
          }
        })
        .start()
    }
    jumpAndRotate()
  }
}

// O字母动画 - 轨道运动
const animateLetterO = () => {
  if (animationParams.letterOAnimation) {
    const orbitAnimation = () => {
      const radius = 3
      new TWEEN.Tween({ angle: 0 })
        .to({ angle: Math.PI * 2 }, 3000)
        .easing(TWEEN.Easing.Sinusoidal.InOut)
        .onUpdate(obj => {
          letterO.position.x = -3 + Math.cos(obj.angle) * radius
          letterO.position.z = Math.sin(obj.angle) * radius
          letterO.rotation.y = obj.angle
        })
        .onComplete(() => {
          if (animationParams.letterOAnimation) {
            orbitAnimation()
          }
        })
        .start()
    }
    orbitAnimation()
  }
}

// V字母动画 - 缩放脉冲
const animateLetterV = () => {
  if (animationParams.letterVAnimation) {
    const pulseAnimation = () => {
      new TWEEN.Tween(letterV.scale)
        .to({ x: 1.5, y: 1.5, z: 1.5 }, 800)
        .easing(TWEEN.Easing.Back.Out)
        .onComplete(() => {
          new TWEEN.Tween(letterV.scale)
            .to({ x: 1, y: 1, z: 1 }, 800)
            .easing(TWEEN.Easing.Back.In)
            .onComplete(() => {
              if (animationParams.letterVAnimation) {
                setTimeout(pulseAnimation, 500)
              }
            })
            .start()
        })
        .start()
    }
    pulseAnimation()
  }
}

// E字母动画 - 摆动
const animateLetterE = () => {
  if (animationParams.letterEAnimation) {
    const swingAnimation = () => {
      new TWEEN.Tween(letterE.rotation)
        .to({ z: Math.PI / 6 }, 1000)
        .easing(TWEEN.Easing.Sinusoidal.InOut)
        .onComplete(() => {
          new TWEEN.Tween(letterE.rotation)
            .to({ z: -Math.PI / 6 }, 1000)
            .easing(TWEEN.Easing.Sinusoidal.InOut)
            .onComplete(() => {
              new TWEEN.Tween(letterE.rotation)
                .to({ z: 0 }, 1000)
                .easing(TWEEN.Easing.Sinusoidal.InOut)
                .onComplete(() => {
                  if (animationParams.letterEAnimation) {
                    setTimeout(swingAnimation, 500)
                  }
                })
                .start()
            })
            .start()
        })
        .start()
    }
    swingAnimation()
  }
}

// 波浪动画
const animateWave = () => {
  if (animationParams.waveAnimation) {
    const letters = [letterL, letterO, letterV, letterE]
    const waveAnimation = () => {
      letters.forEach((letter, index) => {
        setTimeout(() => {
          new TWEEN.Tween(letter.position)
            .to({ y: 4 }, 600)
            .easing(TWEEN.Easing.Sinusoidal.Out)
            .onComplete(() => {
              new TWEEN.Tween(letter.position).to({ y: 0 }, 600).easing(TWEEN.Easing.Sinusoidal.In).start()
            })
            .start()
        }, index * 200)
      })

      if (animationParams.waveAnimation) {
        setTimeout(waveAnimation, 2000)
      }
    }
    waveAnimation()
  }
}

// 旋转动画
const animateRotate = () => {
  if (animationParams.rotateAnimation) {
    const letters = [letterL, letterO, letterV, letterE]
    const rotateAnimation = () => {
      letters.forEach((letter, index) => {
        new TWEEN.Tween(letter.rotation)
          .to(
            {
              x: letter.rotation.x + Math.PI * 2,
              y: letter.rotation.y + Math.PI * 2
            },
            3000
          )
          .easing(TWEEN.Easing.Cubic.InOut)
          .delay(index * 300)
          .start()
      })

      if (animationParams.rotateAnimation) {
        setTimeout(rotateAnimation, 4000)
      }
    }
    rotateAnimation()
  }
}

// 颜色动画
const animateColor = () => {
  if (animationParams.colorAnimation) {
    const letters = [letterL, letterO, letterV, letterE]
    const colors = [
      { r: 1, g: 0.28, b: 0.34 }, // 红
      { r: 1, g: 0.39, b: 0.28 }, // 橙
      { r: 0.37, g: 0.15, b: 0.8 }, // 紫
      { r: 1, g: 0.22, b: 0.22 } // 粉
    ]

    const colorAnimation = () => {
      letters.forEach((letter, index) => {
        const startColor = colors[index]
        const endColor = colors[(index + 1) % colors.length]

        new TWEEN.Tween(startColor)
          .to(endColor, 2000)
          .easing(TWEEN.Easing.Sinusoidal.InOut)
          .onUpdate(() => {
            // 遍历Group中的每个子对象（立方体）
            letter.children.forEach(cube => {
              if (cube.material && cube.material.color) {
                cube.material.color.setRGB(startColor.r, startColor.g, startColor.b)
              }
            })
          })
          .start()
      })

      if (animationParams.colorAnimation) {
        setTimeout(colorAnimation, 2500)
      }
    }
    colorAnimation()
  }
}

// 缩放动画
const animateScale = () => {
  if (animationParams.scaleAnimation) {
    const letters = [letterL, letterO, letterV, letterE]
    const scaleAnimation = () => {
      letters.forEach((letter, index) => {
        setTimeout(() => {
          new TWEEN.Tween(letter.scale)
            .to({ x: 1.8, y: 1.8, z: 1.8 }, 1000)
            .easing(TWEEN.Easing.Elastic.Out)
            .onComplete(() => {
              new TWEEN.Tween(letter.scale).to({ x: 1, y: 1, z: 1 }, 1000).easing(TWEEN.Easing.Elastic.In).start()
            })
            .start()
        }, index * 400)
      })

      if (animationParams.scaleAnimation) {
        setTimeout(scaleAnimation, 3000)
      }
    }
    scaleAnimation()
  }
}

// 开始所有动画
const startAllAnimations = () => {
  animationParams.letterLAnimation = true
  animationParams.letterOAnimation = true
  animationParams.letterVAnimation = true
  animationParams.letterEAnimation = true
  animationParams.waveAnimation = true
  animationParams.rotateAnimation = true
  animationParams.colorAnimation = true
  animationParams.scaleAnimation = true

  animateLetterL()
  animateLetterO()
  animateLetterV()
  animateLetterE()
  animateWave()
  animateRotate()
  animateColor()
  animateScale()
}

// 停止所有动画
const stopAllAnimations = () => {
  Object.keys(animationParams).forEach(key => {
    if (typeof animationParams[key] === 'boolean') {
      animationParams[key] = false
    }
  })

  TWEEN.removeAll()
}

// 重置位置
const resetPositions = () => {
  stopAllAnimations()

  // 重置L
  letterL.position.set(-12, -1.5, 0)
  letterL.rotation.set(0, 0, 0)
  letterL.scale.set(1, 1, 1)
  // 重置L的颜色
  letterL.children.forEach(cube => {
    if (cube.material && cube.material.color) {
      cube.material.color.setHex(letterL.userData.originalColor)
    }
  })

  // 重置O
  letterO.position.set(-4, -1.5, 0)
  letterO.rotation.set(0, 0, 0)
  letterO.scale.set(1, 1, 1)
  // 重置O的颜色
  letterO.children.forEach(cube => {
    if (cube.material && cube.material.color) {
      cube.material.color.setHex(letterO.userData.originalColor)
    }
  })

  // 重置V
  letterV.position.set(4, -1.5, 0)
  letterV.rotation.set(0, 0, 0)
  letterV.scale.set(1, 1, 1)
  // 重置V的颜色
  letterV.children.forEach(cube => {
    if (cube.material && cube.material.color) {
      cube.material.color.setHex(letterV.userData.originalColor)
    }
  })

  // 重置E
  letterE.position.set(12, -1.5, 0)
  letterE.rotation.set(0, 0, 0)
  letterE.scale.set(1, 1, 1)
  // 重置E的颜色
  letterE.children.forEach(cube => {
    if (cube.material && cube.material.color) {
      cube.material.color.setHex(letterE.userData.originalColor)
    }
  })
}

// 创建GUI控制器
const createGUI = () => {
  gui = new GUI()
  gui.title('LOVE 字母动画控制')

  // 单个字母控制
  const letterFolder = gui.addFolder('单个字母动画')
  letterFolder
    .add(animationParams, 'letterLAnimation')
    .name('L - 跳跃旋转')
    .onChange(() => {
      if (animationParams.letterLAnimation) animateLetterL()
    })
  letterFolder
    .add(animationParams, 'letterOAnimation')
    .name('O - 轨道运动')
    .onChange(() => {
      if (animationParams.letterOAnimation) animateLetterO()
    })
  letterFolder
    .add(animationParams, 'letterVAnimation')
    .name('V - 缩放脉冲')
    .onChange(() => {
      if (animationParams.letterVAnimation) animateLetterV()
    })
  letterFolder
    .add(animationParams, 'letterEAnimation')
    .name('E - 摆动')
    .onChange(() => {
      if (animationParams.letterEAnimation) animateLetterE()
    })

  // 组合动画控制
  const groupFolder = gui.addFolder('组合动画')
  groupFolder
    .add(animationParams, 'waveAnimation')
    .name('波浪动画')
    .onChange(() => {
      if (animationParams.waveAnimation) animateWave()
    })
  groupFolder
    .add(animationParams, 'rotateAnimation')
    .name('旋转动画')
    .onChange(() => {
      if (animationParams.rotateAnimation) animateRotate()
    })
  groupFolder
    .add(animationParams, 'colorAnimation')
    .name('颜色动画')
    .onChange(() => {
      if (animationParams.colorAnimation) animateColor()
    })
  groupFolder
    .add(animationParams, 'scaleAnimation')
    .name('缩放动画')
    .onChange(() => {
      if (animationParams.scaleAnimation) animateScale()
    })

  // 全局控制
  const globalFolder = gui.addFolder('全局控制')
  globalFolder.add(animationParams, 'startAllAnimations').name('🎉 开始所有动画')
  globalFolder.add(animationParams, 'stopAllAnimations').name('⏹️ 停止所有动画')
  globalFolder.add(animationParams, 'resetPositions').name('🔄 重置位置')

  // 默认展开文件夹
  letterFolder.open()
  groupFolder.open()
  globalFolder.open()
}

// 窗口大小调整
const onWindowResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

// 动画循环
const animate = () => {
  animationId = requestAnimationFrame(animate)

  // 更新Tween动画
  TWEEN.update()

  // 更新控制器
  controls.update()

  // 渲染场景
  renderer.render(scene, camera)
}

// 清理函数
const cleanup = () => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }

  TWEEN.removeAll()

  if (gui) {
    gui.destroy()
  }

  window.removeEventListener('resize', onWindowResize)

  if (renderer && screenDom.value) {
    screenDom.value.removeChild(renderer.domElement)
    renderer.dispose()
  }
}

// 组件挂载
onMounted(() => {
  initScene()
  createLoveLetters()
  addLights()
  createGUI()

  window.addEventListener('resize', onWindowResize)
  animate()
})

// 组件卸载
onUnmounted(() => {
  cleanup()
})
</script>

<style scoped>
.screen-dom {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}
</style>
